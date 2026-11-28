import { mountThemeSwitcher } from "../../scripts/theme-manager.js";

mountThemeSwitcher('#history-theme-slot');

const params = new URLSearchParams(window.location.search);
const index = params.get('index');

const exams = JSON.parse(localStorage.getItem('history_exams')) || [];
if (exams[index]) {
    const { name, point, time, part1, part2 } = exams[index];
    document.querySelector('.point').innerHTML = `Điểm: ${point} / 10`;
    document.querySelector('.name-exam').innerHTML = `<strong>Thời điểm nộp bài:</strong> ${name}`;
    document.querySelector('.time-exam').innerHTML = `<strong>Thời gian làm bài:</strong> ${Math.floor(time / 60)} phút ${time % 60} giây`;
    document.querySelector('.multiple-choice').innerHTML = part1;
    document.querySelector('.constructed-response').innerHTML = part2;
}
