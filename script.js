(() => {
  // Каракол убактысы: UTC+6. Той: 5-декабрь 2026, саат 11:00.
  const target = new Date('2026-12-05T11:00:00+06:00').getTime();
  const ids = ['days','hours','minutes','seconds'];
  const els = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
  const countdown = document.getElementById('countdown');
  const done = document.getElementById('done');
  const pad = n => String(n).padStart(2, '0');

  function update() {
    const ms = target - Date.now();
    if (ms <= 0) {
      ids.forEach(id => els[id].textContent = '00');
      countdown.hidden = true;
      done.hidden = false;
      return;
    }
    const total = Math.floor(ms / 1000);
    els.days.textContent = String(Math.floor(total / 86400)).padStart(2, '0');
    els.hours.textContent = pad(Math.floor(total % 86400 / 3600));
    els.minutes.textContent = pad(Math.floor(total % 3600 / 60));
    els.seconds.textContent = pad(total % 60);
  }
  update();
  setInterval(update, 1000);

  // Жеңил алтын чаңчалар — кошумча сүрөт файлы талап кылынбайт.
  const layer = document.querySelector('.sparkles');
  const count = matchMedia('(max-width:600px)').matches ? 12 : 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    p.className = 'sparkle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.setProperty('--duration', (9 + Math.random() * 12) + 's');
    p.style.animationDelay = (Math.random() * 12) + 's';
    layer.appendChild(p);
  }
})();
