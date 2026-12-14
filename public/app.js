const swStatus = document.getElementById('sw-status');
const netStatus = document.getElementById('net-status');
const newsTime = document.getElementById('news-time');
const tipsTime = document.getElementById('tips-time');
const newsList = document.getElementById('news-list');
const tipsList = document.getElementById('tips-list');
const installBtn = document.getElementById('install-btn');
const refreshBtn = document.getElementById('refresh-btn');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      swStatus.textContent = `SW активен (scope: ${reg.scope})`;
      swStatus.classList.add('ok');
    } catch (err) {
      swStatus.textContent = `Ошибка SW: ${err.message}`;
      swStatus.classList.add('err');
    }
  });
} else {
  swStatus.textContent = 'Service Worker не поддерживается';
}

function updateNetStatus() {
  if (navigator.onLine) {
    netStatus.textContent = 'Онлайн';
    netStatus.className = 'status ok';
  } else {
    netStatus.textContent = 'Вы офлайн';
    netStatus.className = 'status err';
  }
}
window.addEventListener('online', updateNetStatus);
window.addEventListener('offline', updateNetStatus);
updateNetStatus();

async function loadNews() {
  try {
    const res = await fetch('/api/news');
    const data = await res.json();
    newsTime.textContent = `Данные с сервера: ${new Date(data.serverTime).toLocaleTimeString()}`;
    newsList.innerHTML = data.items.map(
      (n) => `<li><b>${n.title}</b><span class="tag">${n.category}</span><p>${n.summary}</p></li>`
    ).join('');
  } catch (err) {
    newsTime.textContent = 'Не удалось загрузить новости';
  }
}

async function loadTips() {
  try {
    const res = await fetch('/api/tips');
    const data = await res.json();
    tipsTime.textContent = `Обновлено: ${new Date(data.updatedAt).toLocaleTimeString()}`;
    tipsList.innerHTML = data.items.map(
      (t) => `<li><b>${t.title}</b><p>${t.text}</p></li>`
    ).join('');
  } catch (err) {
    tipsTime.textContent = 'Не удалось загрузить советы';
  }
}

function loadAll() {
  loadNews();
  loadTips();
}
loadAll();
refreshBtn.addEventListener('click', loadAll);

let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installBtn.hidden = true;
  swStatus.textContent = 'Приложение установлено!';
});
