const { DateTime } = luxon;

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

function pad(n) {
  return String(n).padStart(2, '0');
}

function tick() {
  const tz = document.getElementById('timezone').value;
  const now = DateTime.now().setZone(tz);

  const h24 = now.hour;
  const h12 = h24 % 12 || 12;
  const m = now.minute;
  const s = now.second;
  const period = h24 < 12 ? 'AM' : 'PM';

  document.querySelector('.hours').textContent = pad(h12);
  document.querySelector('.minutes').textContent = pad(m);
  document.querySelector('.seconds').textContent = pad(s);
  document.querySelector('.period').textContent = period;
  document.querySelector('.day').textContent = dayNames[now.weekday % 7];
  document.querySelector('.day2').textContent = pad(now.day);
  document.querySelectorAll('.month').forEach(el => el.textContent = months[now.month - 1]);
  document.querySelectorAll('.year').forEach(el => el.textContent = now.year);

  document.getElementById('prog-h').style.width = (h24 / 24 * 100).toFixed(1) + '%';
  document.getElementById('prog-m').style.width = (m / 60 * 100).toFixed(1) + '%';
  document.getElementById('prog-s').style.width = (s / 60 * 100).toFixed(1) + '%';
}

tick();
setInterval(tick, 1000);
document.getElementById('timezone').addEventListener('change', tick);


const hamburger = document.querySelector('.hamburger');
const mobileLinks = document.querySelector('.mobile-navigation-links');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileLinks.classList.toggle('active');
});