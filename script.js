let time = 1500;
let interval = null;
const timerEl = document.getElementById('timer');

function updateDisplay() {
  const m = Math.floor(time / 60).toString().padStart(2, '0');
  const s = (time % 60).toString().padStart(2, '0');
  timerEl.textContent = `${m}:${s}`;
}

function startTimer() {
  if (interval) return;
  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(interval);
      interval = null;
      alert('Lejárt az idő! Tarts egy rövid szünetet.');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  pauseTimer();
  time = 1500;
  updateDisplay();
}

function addTask() {
  const input = document.getElementById('taskInput');
  if (!input.value.trim()) return;
  const li = document.createElement('li');
  li.innerHTML = `<span onclick="this.parentElement.classList.toggle('done')">${input.value}</span>
                  <button class="del" onclick="this.parentElement.remove()">X</button>`;
  document.getElementById('taskList').appendChild(li);
  input.value = '';
}