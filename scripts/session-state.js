// Session State & Halfway Resume Manager (Tabs, Filters, In-progress Lessons & Exams)

function safeGet(key, fallback = null) {
    try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
}

function safeSet(key, val) {
    try {
        if (val === null || val === undefined) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(val));
    } catch {}
}

export function saveUiState(appId, page, state) {
    const key = `superapp_ui_${appId}_${page}`;
    const prev = safeGet(key, {});
    safeSet(key, { ...prev, ...state, updatedAt: Date.now() });
}

export function getUiState(appId, page) {
    return safeGet(`superapp_ui_${appId}_${page}`, {});
}

// Resume Lesson
export function saveResumeLesson(appId, data) {
    safeSet(`superapp_resume_lesson_${appId}`, { ...data, updatedAt: Date.now() });
}

export function getResumeLesson(appId) {
    return safeGet(`superapp_resume_lesson_${appId}`, null);
}

export function clearResumeLesson(appId) {
    safeSet(`superapp_resume_lesson_${appId}`, null);
}

// Resume Exam
export function saveResumeExam(appId, data) {
    safeSet(`superapp_resume_exam_${appId}`, { ...data, updatedAt: Date.now() });
}

export function getResumeExam(appId) {
    return safeGet(`superapp_resume_exam_${appId}`, null);
}

export function clearResumeExam(appId) {
    safeSet(`superapp_resume_exam_${appId}`, null);
}
