const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

let startTime = 0;
let elapsedTime = 0;
let timeId = null;
let isRunning = false;

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    return `${minutes}:${seconds}:${centiseconds}`;
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

function tick() {
    const now = Date.now();
    elapsedTime = now - startTime;
    updateDisplay();
}

function start() {
    if (isRunning) return;

    isRunning = true;
    startTime = Date.now() - elapsedTime;
    timeId = setInterval(tick, 10); // Fixed variable name
}

function stop() {
    if (!isRunning) return; // Fixed logic condition

    isRunning = false;
    clearInterval(timeId);
    timeId = null;
}

function reset() {
    if (isRunning) {
        clearInterval(timeId);
        timeId = null;
        isRunning = false;
    }
    elapsedTime = 0;
    updateDisplay();
}

startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);