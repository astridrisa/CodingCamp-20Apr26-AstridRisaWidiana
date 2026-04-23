// ── DARK / LIGHT MODE ──────────────────────────────────────
const toggle = document.getElementById('darkModeToggle');
const icon   = document.getElementById('themeIcon');

function applyTheme(isLight) {
  document.body.classList.toggle('light', isLight);
  icon.textContent = isLight ? '🌙' : '☀️';
}
applyTheme(localStorage.getItem('theme') === 'light');

toggle.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light');
  applyTheme(isLight);
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ── CLOCK & GREETING ───────────────────────────────────────
const DAYS   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni',
                'Juli','Agustus','September','Oktober','November','Desember'];

function updateClock() {
  const now = new Date();
  const hh  = String(now.getHours()).padStart(2,'0');
  const mm  = String(now.getMinutes()).padStart(2,'0');
  const ss  = String(now.getSeconds()).padStart(2,'0');
  document.getElementById('clock').textContent = `${hh}:${mm}:${ss}`;

  document.getElementById('dateDisplay').textContent =
    `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  const h = now.getHours();
  const salut = h >= 4 && h < 11 ? 'Selamat Pagi'
              : h >= 11 && h < 15 ? 'Selamat Siang'
              : h >= 15 && h < 18 ? 'Selamat Sore'
              : 'Selamat Malam';

  const name = localStorage.getItem('userName') || '';
  document.getElementById('greeting').textContent =
    name ? `${salut}, ${name}! 👋` : `${salut}! 👋`;
}
setInterval(updateClock, 1000);
updateClock();

// Load saved name
const nameInput = document.getElementById('customName');
nameInput.value = localStorage.getItem('userName') || '';

function saveName() {
  const n = nameInput.value.trim();
  localStorage.setItem('userName', n);
  updateClock();
}
nameInput.addEventListener('keydown', e => { if(e.key==='Enter') saveName(); });

// ── POMODORO TIMER ─────────────────────────────────────────
const CIRCUMFERENCE = 2 * Math.PI * 88; // r=88

let pomoDur    = parseInt(localStorage.getItem('pomoDur')) || 25;
let totalSecs  = pomoDur * 60;
let remaining  = totalSecs;
let timerInt   = null;
let isRunning  = false;

const ringEl   = document.getElementById('timerRing');
const dispEl   = document.getElementById('timerDisplay');
const pomoInp  = document.getElementById('pomodoroInput');

ringEl.style.strokeDasharray  = CIRCUMFERENCE;
ringEl.style.strokeDashoffset = 0;
pomoInp.value = pomoDur;
renderTimer();

function renderTimer() {
  const m = String(Math.floor(remaining / 60)).padStart(2,'0');
  const s = String(remaining % 60).padStart(2,'0');
  dispEl.textContent = `${m}:${s}`;

  const pct    = remaining / totalSecs;
  const offset = CIRCUMFERENCE * (1 - pct);
  ringEl.style.strokeDashoffset = offset;
}

function setPomodoro() {
  const v = parseInt(pomoInp.value);
  if (isNaN(v) || v < 1 || v > 60) { alert('Masukkan angka 1–60 menit'); return; }
  stopTimer();
  pomoDur   = v;
  totalSecs = v * 60;
  remaining = totalSecs;
  localStorage.setItem('pomoDur', v);
  renderTimer();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerInt  = setInterval(() => {
    if (remaining <= 0) {
      clearInterval(timerInt);
      isRunning = false;
      alert('⏰ Waktu fokus habis! Istirahat sebentar ya.');
      return;
    }
    remaining--;
    renderTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInt);
  isRunning = false;
}

function resetTimer() {
  stopTimer();
  remaining = totalSecs;
  renderTimer();
}

// ── TO-DO LIST ─────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  const ul    = document.getElementById('taskList');
  const empty = document.getElementById('taskEmpty');
  ul.innerHTML = '';
  empty.style.display = tasks.length ? 'none' : 'block';

  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');

    li.innerHTML = `
      <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTask(${i})">
      <span class="task-text" id="tt-${i}">${esc(task.text)}</span>
      <input class="task-edit-input" id="te-${i}" value="${esc(task.text)}" style="display:none">
      <div class="task-actions">
        <button class="btn-mini btn-edit-m" onclick="startEdit(${i})">Edit</button>
        <button class="btn-mini btn-save-m" id="sb-${i}" onclick="saveEdit(${i})" style="display:none">✓</button>
        <button class="btn-mini btn-del-m"  onclick="deleteTask(${i})">✕</button>
      </div>`;
    ul.appendChild(li);
  });
}

function addTask() {
  const inp  = document.getElementById('taskInput');
  const text = inp.value.trim();
  if (!text) return;

  // CHALLENGE: no duplicates
  if (tasks.some(t => t.text.toLowerCase() === text.toLowerCase())) {
    shake(inp);
    alert('⚠️ Tugas ini sudah ada!');
    return;
  }
  tasks.push({ text, done: false });
  saveTasks(); renderTasks();
  inp.value = '';
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  saveTasks(); renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  saveTasks(); renderTasks();
}

function startEdit(i) {
  document.getElementById('tt-' + i).style.display = 'none';
  document.getElementById('te-' + i).style.display = 'inline-block';
  document.getElementById('sb-' + i).style.display = 'inline-block';
  document.getElementById('te-' + i).focus();
}

function saveEdit(i) {
  const val = document.getElementById('te-' + i).value.trim();
  if (!val) return;
  if (tasks.some((t, idx) => idx !== i && t.text.toLowerCase() === val.toLowerCase())) {
    alert('⚠️ Nama tugas sudah ada!'); return;
  }
  tasks[i].text = val;
  saveTasks(); renderTasks();
}

// CHALLENGE: sort A-Z
function sortTasks() {
  tasks.sort((a, b) => a.text.localeCompare(b.text));
  saveTasks(); renderTasks();
}

document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── QUICK LINKS ────────────────────────────────────────────
let links = JSON.parse(localStorage.getItem('quickLinks') || 'null') || [
  { name: 'Google',   url: 'https://google.com' },
  { name: 'Gmail',    url: 'https://gmail.com'  },
  { name: 'GitHub',   url: 'https://github.com' },
  { name: 'YouTube',  url: 'https://youtube.com'},
];

function saveLinks() { localStorage.setItem('quickLinks', JSON.stringify(links)); }

function renderLinks() {
  const container = document.getElementById('linkList');
  container.innerHTML = '';
  links.forEach((lnk, i) => {
    const a = document.createElement('a');
    a.className   = 'link-chip';
    a.href        = lnk.url;
    a.target      = '_blank';
    a.rel         = 'noopener noreferrer';
    a.innerHTML   = `<span class="chip-icon">🔗</span>${esc(lnk.name)}<span class="del-chip" onclick="deleteLink(event,${i})">✕</span>`;
    container.appendChild(a);
  });
}

function addLink() {
  const name = document.getElementById('linkName').value.trim();
  let   url  = document.getElementById('linkURL').value.trim();
  if (!name || !url) { alert('Isi nama dan URL dulu!'); return; }
  if (!url.startsWith('http')) url = 'https://' + url;
  links.push({ name, url });
  saveLinks(); renderLinks();
  document.getElementById('linkName').value = '';
  document.getElementById('linkURL').value  = '';
}

function deleteLink(e, i) {
  e.preventDefault();
  links.splice(i, 1);
  saveLinks(); renderLinks();
}

document.getElementById('linkURL').addEventListener('keydown', e => {
  if (e.key === 'Enter') addLink();
});

// ── UTILS ──────────────────────────────────────────────────
function esc(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function shake(el) {
  el.style.animation = 'none';
  requestAnimationFrame(() => {
    el.style.animation = 'shake 0.35s ease';
  });
}

// add shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0)}
  20%{transform:translateX(-8px)}
  40%{transform:translateX(8px)}
  60%{transform:translateX(-5px)}
  80%{transform:translateX(5px)}
}`;
document.head.appendChild(style);

// ── INIT ───────────────────────────────────────────────────
renderTasks();
renderLinks();