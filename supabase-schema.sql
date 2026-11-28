-- SuperApp Free Cloud Database Schema (Supabase PostgreSQL - Optimized for >1,000+ Accounts)
-- Hướng dẫn: Mở 1 Supabase Project Free -> SQL Editor -> Paste và Run toàn bộ script này.
-- Dùng chung 1 Supabase URL & ANON_KEY cho cả 3 ứng dụng (toan9, toan12, chem12).

create extension if not exists pgcrypto with schema extensions;

-- 1) Bảng tài khoản tối ưu (không lệ thuộc SMTP 2 email/giờ của GoTrue Auth)
create table if not exists public.app_accounts (
    id uuid primary key default gen_random_uuid(),
    username text not null unique,
    display_name text not null default 'Học sinh',
    password_hash text not null,
    created_at timestamptz not null default now()
);

create table if not exists public.app_sessions (
    token_hash text primary key,
    user_id uuid not null references public.app_accounts(id) on delete cascade,
    expires_at timestamptz not null,
    created_at timestamptz not null default now()
);

create index if not exists idx_app_sessions_user_id on public.app_sessions(user_id);

create table if not exists public.app_user_progress (
    user_id uuid not null references public.app_accounts(id) on delete cascade,
    app_id text not null default 'toan9',
    display_name text not null default 'Học sinh',
    theme text not null default 'emerald-light',
    lesson_progress jsonb not null default '{}'::jsonb,
    exam_history jsonb not null default '[]'::jsonb,
    updated_at timestamptz not null default now(),
    primary key (user_id, app_id)
);

-- Bật RLS và không cấp policy đọc/ghi trực tiếp cho anon (chỉ thao tác qua RPC SECURITY DEFINER)
alter table public.app_accounts enable row level security;
alter table public.app_sessions enable row level security;
alter table public.app_user_progress enable row level security;

-- 2) Giữ lại bảng legacy user_progress để tương thích tài khoản Supabase Auth cũ (nếu có)
create table if not exists public.user_progress (
    user_id uuid primary key references auth.users(id) on delete cascade,
    display_name text not null default 'Học sinh',
    theme text not null default 'emerald-light',
    lesson_progress jsonb not null default '{}'::jsonb,
    exam_history jsonb not null default '[]'::jsonb,
    updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

do $$
begin
    create policy "Users can view own progress"
        on public.user_progress for select
        using (auth.uid() = user_id);
exception when duplicate_object then null;
end $$;

do $$
begin
    create policy "Users can insert own progress"
        on public.user_progress for insert
        with check (auth.uid() = user_id);
exception when duplicate_object then null;
end $$;

do $$
begin
    create policy "Users can update own progress"
        on public.user_progress for update
        using (auth.uid() = user_id);
exception when duplicate_object then null;
end $$;

-- 3) Các hàm RPC không giới hạn SMTP & không hết hạn JWT 1 giờ (session 180 ngày trượt)
create or replace function public.app_register(
    p_username text,
    p_password text,
    p_display_name text default '',
    p_app_id text default 'toan9'
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_user text := lower(trim(coalesce(p_username, '')));
    v_name text := trim(coalesce(p_display_name, ''));
    v_app text := coalesce(nullif(trim(p_app_id), ''), 'toan9');
    v_uid uuid;
    v_raw_token text;
    v_token_hash text;
    v_exp timestamptz := now() + interval '180 days';
begin
    if length(v_user) < 3 or length(v_user) > 120 or v_user ~ '\s' then
        raise exception 'INVALID_USERNAME';
    end if;
    if length(coalesce(p_password, '')) < 6 or length(p_password) > 128 then
        raise exception 'WEAK_PASSWORD';
    end if;
    if v_name = '' then
        v_name := split_part(v_user, '@', 1);
    end if;

    insert into public.app_accounts (username, display_name, password_hash)
    values (v_user, left(v_name, 80), extensions.crypt(p_password, extensions.gen_salt('bf', 8)))
    returning id into v_uid;

    v_raw_token := encode(extensions.gen_random_bytes(32), 'hex');
    v_token_hash := encode(extensions.digest(convert_to(v_raw_token, 'utf8'), 'sha256'), 'hex');

    insert into public.app_sessions (token_hash, user_id, expires_at)
    values (v_token_hash, v_uid, v_exp);

    insert into public.app_user_progress (user_id, app_id, display_name)
    values (v_uid, v_app, left(v_name, 80))
    on conflict (user_id, app_id) do nothing;

    return jsonb_build_object(
        'user_id', v_uid,
        'username', v_user,
        'display_name', left(v_name, 80),
        'app_id', v_app,
        'access_token', v_raw_token,
        'expires_at', v_exp
    );
exception
    when unique_violation then
        raise exception 'DUPLICATE_USERNAME';
end;
$$;

create or replace function public.app_login(
    p_username text,
    p_password text,
    p_app_id text default 'toan9'
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_user text := lower(trim(coalesce(p_username, '')));
    v_app text := coalesce(nullif(trim(p_app_id), ''), 'toan9');
    v_acc public.app_accounts%rowtype;
    v_prog public.app_user_progress%rowtype;
    v_raw_token text;
    v_token_hash text;
    v_exp timestamptz := now() + interval '180 days';
begin
    select * into v_acc from public.app_accounts where username = v_user;
    if not found then
        raise exception 'INVALID_CREDENTIALS';
    end if;
    if v_acc.password_hash <> extensions.crypt(coalesce(p_password, ''), v_acc.password_hash) then
        raise exception 'INVALID_CREDENTIALS';
    end if;

    -- Dọn session hết hạn và chỉ giữ tối đa 4 session gần nhất của mỗi tài khoản
    delete from public.app_sessions
    where user_id = v_acc.id
      and (
          expires_at < now()
          or token_hash in (
              select token_hash from public.app_sessions
              where user_id = v_acc.id
              order by created_at desc
              offset 4
          )
      );

    v_raw_token := encode(extensions.gen_random_bytes(32), 'hex');
    v_token_hash := encode(extensions.digest(convert_to(v_raw_token, 'utf8'), 'sha256'), 'hex');
    insert into public.app_sessions (token_hash, user_id, expires_at)
    values (v_token_hash, v_acc.id, v_exp);

    select * into v_prog
    from public.app_user_progress
    where user_id = v_acc.id and app_id = v_app;

    return jsonb_build_object(
        'user_id', v_acc.id,
        'username', v_acc.username,
        'display_name', coalesce(v_prog.display_name, v_acc.display_name),
        'app_id', v_app,
        'access_token', v_raw_token,
        'expires_at', v_exp,
        'theme', v_prog.theme,
        'lesson_progress', coalesce(v_prog.lesson_progress, '{}'::jsonb),
        'exam_history', coalesce(v_prog.exam_history, '[]'::jsonb)
    );
end;
$$;

create or replace function public.app_get_progress(
    p_token text,
    p_app_id text default 'toan9'
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_app text := coalesce(nullif(trim(p_app_id), ''), 'toan9');
    v_token_hash text := encode(extensions.digest(convert_to(coalesce(p_token, ''), 'utf8'), 'sha256'), 'hex');
    v_sess public.app_sessions%rowtype;
    v_prog public.app_user_progress%rowtype;
    v_acc public.app_accounts%rowtype;
begin
    select * into v_sess
    from public.app_sessions
    where token_hash = v_token_hash and expires_at > now();
    if not found then
        raise exception 'SESSION_EXPIRED';
    end if;

    if v_sess.expires_at < now() + interval '150 days' then
        update public.app_sessions
        set expires_at = now() + interval '180 days'
        where token_hash = v_token_hash;
    end if;

    select * into v_acc from public.app_accounts where id = v_sess.user_id;
    select * into v_prog
    from public.app_user_progress
    where user_id = v_sess.user_id and app_id = v_app;

    return jsonb_build_object(
        'user_id', v_sess.user_id,
        'app_id', v_app,
        'display_name', coalesce(v_prog.display_name, v_acc.display_name, 'Học sinh'),
        'theme', coalesce(v_prog.theme, 'emerald-light'),
        'lesson_progress', coalesce(v_prog.lesson_progress, '{}'::jsonb),
        'exam_history', coalesce(v_prog.exam_history, '[]'::jsonb),
        'updated_at', v_prog.updated_at
    );
end;
$$;

create or replace function public.app_save_progress(
    p_token text,
    p_app_id text default 'toan9',
    p_display_name text default null,
    p_theme text default null,
    p_lesson_progress jsonb default '{}'::jsonb,
    p_exam_history jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_app text := coalesce(nullif(trim(p_app_id), ''), 'toan9');
    v_token_hash text := encode(extensions.digest(convert_to(coalesce(p_token, ''), 'utf8'), 'sha256'), 'hex');
    v_sess public.app_sessions%rowtype;
    v_name text := nullif(trim(coalesce(p_display_name, '')), '');
    v_theme text := nullif(trim(coalesce(p_theme, '')), '');
begin
    select * into v_sess
    from public.app_sessions
    where token_hash = v_token_hash and expires_at > now();
    if not found then
        raise exception 'SESSION_EXPIRED';
    end if;

    if v_sess.expires_at < now() + interval '150 days' then
        update public.app_sessions
        set expires_at = now() + interval '180 days'
        where token_hash = v_token_hash;
    end if;

    insert into public.app_user_progress (
        user_id, app_id, display_name, theme, lesson_progress, exam_history, updated_at
    )
    values (
        v_sess.user_id,
        v_app,
        coalesce(left(v_name, 80), 'Học sinh'),
        coalesce(left(v_theme, 40), 'emerald-light'),
        coalesce(p_lesson_progress, '{}'::jsonb),
        coalesce(p_exam_history, '[]'::jsonb),
        now()
    )
    on conflict (user_id, app_id) do update set
        display_name = coalesce(left(v_name, 80), public.app_user_progress.display_name),
        theme = coalesce(left(v_theme, 40), public.app_user_progress.theme),
        lesson_progress = coalesce(p_lesson_progress, public.app_user_progress.lesson_progress),
        exam_history = coalesce(p_exam_history, public.app_user_progress.exam_history),
        updated_at = now();

    return jsonb_build_object('ok', true, 'app_id', v_app, 'updated_at', now());
end;
$$;

create or replace function public.app_keepalive()
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_count bigint := 0;
begin
    select count(*) into v_count from public.app_accounts;
    delete from public.app_sessions where expires_at < now();
    return jsonb_build_object('ok', true, 'accounts', v_count, 'ts', now());
end;
$$;

revoke all on function public.app_register(text, text, text, text) from public;
revoke all on function public.app_login(text, text, text) from public;
revoke all on function public.app_get_progress(text, text) from public;
revoke all on function public.app_save_progress(text, text, text, text, jsonb, jsonb) from public;
revoke all on function public.app_keepalive() from public;

grant execute on function public.app_register(text, text, text, text) to anon, authenticated;
grant execute on function public.app_login(text, text, text) to anon, authenticated;
grant execute on function public.app_get_progress(text, text) to anon, authenticated;
grant execute on function public.app_save_progress(text, text, text, text, jsonb, jsonb) to anon, authenticated;
grant execute on function public.app_keepalive() to anon, authenticated;
