const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

const NEWS = [
  { id: 1, title: 'Вышел Node.js 22 LTS: что нового', category: 'backend', summary: 'Стабильная ветка с поддержкой require() ESM и ускоренным fetch.' },
  { id: 2, title: 'Chrome 140 ужесточил политику сторонних cookies', category: 'browser', summary: 'Разработчикам рекомендуют переходить на Storage Access API.' },
  { id: 3, title: 'V8 ускорил разбор JSON на 30%', category: 'performance', summary: 'Новый парсер заметно ускоряет работу REST API на Node.' },
  { id: 4, title: 'CSS scroll-driven animations больше не под флагом', category: 'frontend', summary: 'Анимации от прокрутки теперь доступны во всех Chromium-браузерах.' },
  { id: 5, title: 'npm представил уведомления о скомпрометированных пакетах', category: 'security', summary: 'Оповещения приходят прямо в консоль при install.' },
  { id: 6, title: 'Deno 3: встроенный WebSocket-сервер стал стабильным', category: 'backend', summary: 'Обновление упрощает создание realtime-приложений.' },
  { id: 7, title: 'PWA-установки выросли на 40% за год', category: 'pwa', summary: 'Всё больше сервисов отказываются от сторов в пользу веб-приложений.' },
  { id: 8, title: 'TypeScript 6.0 в бете: инкрементальные сборки по умолчанию', category: 'frontend', summary: 'Крупные проекты теперь собираются в два раза быстрее.' }
];

const TIPS = [
  { id: 1, title: 'Promise.all vs Promise.allSettled', text: 'allSettled ждёт все промисы даже при ошибке одного — удобно для независимых запросов.' },
  { id: 2, title: 'const в объектах', text: 'const не делает объект неизменяемым: замораживайте его через Object.freeze().' },
  { id: 3, title: 'Шаблонные строки', text: 'Внутри `${}` можно любое выражение — включая вызовы функций и вложенные шаблоны.' },
  { id: 4, title: 'Debounce и throttle', text: 'Debounce ждёт паузу в событиях, throttle ограничивает частоту вызовов.' },
  { id: 5, title: '&& vs ??', text: '?? срабатывает только на null/undefined, а && — на любом falsy-значении.' }
];

app.get('/api/news', (req, res) => {
  res.json({ serverTime: new Date().toISOString(), items: NEWS });
});

app.get('/api/tips', (req, res) => {
  setTimeout(() => {
    res.json({ updatedAt: new Date().toISOString(), items: TIPS });
  }, 750);
});

app.listen(PORT, () => {
  console.log(`PWA caching lab: http://localhost:${PORT}`);
});
