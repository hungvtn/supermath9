@echo off
chcp 65001 >nul
title SuperMath9 — Học Toán 9 & Ôn Thi Vào 10 (GDPT 2018)
echo [*] Dang khoi dong may chu SuperMath9 tai http://127.0.0.1:8765/ ...
start "" "http://127.0.0.1:8765/"
python server.py
pause
