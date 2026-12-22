import { startMetrika, trackMetrikaGoal } from './metrika.js';

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const dialog = document.querySelector('.request-dialog');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('shown');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.querySelector('span').textContent = isOpen ? '−' : '+';
});

document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('shown');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelector('span').textContent = '+';
}));

const closeDialog = () => {
  dialog.classList.remove('shown');
  dialog.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('dialog-open');
};

const openDialog = () => {
  dialog.classList.add('shown');
  dialog.setAttribute('aria-hidden', 'false');
  document.body.classList.add('dialog-open');
};

document.querySelectorAll('.open-request').forEach(button => button.addEventListener('click', openDialog));
document.querySelector('.dialog-close')?.addEventListener('click', closeDialog);
dialog?.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDialog(); });
document.querySelector('#concept-lead-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  const note = document.querySelector('.form-note');
  submit.disabled = true;
  try {
    const fields = Object.fromEntries(new FormData(form));
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: fields.name, phone: fields.phone, privacy: fields.privacy === 'on', product: 'Общий запрос с главной страницы' })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Не удалось отправить заявку.');
    form.innerHTML = '<p class="sent-message">Спасибо! Заявка принята. Мы перезвоним вам в ближайшее время.</p>';
    trackMetrikaGoal('lead_submit_success', { form: 'main' });
    note?.remove();
  } catch (error) {
    note.textContent = `${error.message} Позвоните нам: +7 (965) 408-79-15.`;
  } finally {
    submit.disabled = false;
  }
});

try {
  if (!sessionStorage.getItem('poetry-stone-call-popup')) {
    window.setTimeout(() => {
      if (!dialog.classList.contains('shown')) openDialog();
      sessionStorage.setItem('poetry-stone-call-popup', 'shown');
    }, 15000);
  }
} catch { /* The manual form remains available if storage is blocked. */ }

function visitorId() {
  let id = localStorage.getItem('ps_visitor_id');
  if (!id) { id = crypto.randomUUID?.() || `ps-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; localStorage.setItem('ps_visitor_id', id); }
  return id;
}
function trackVisit() {
  const utmSource = new URLSearchParams(location.search).get('utm_source') || '';
  fetch('/api/visit', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ visitorId:visitorId(), path:location.pathname, referrer:document.referrer, utmSource }) }).catch(() => {});
}
function analyticsConsent() {
  const choice = localStorage.getItem('ps_analytics_consent');
  if (choice === 'yes') { startMetrika(); return trackVisit(); }
  if (choice) return;
  const banner = document.createElement('aside');
  banner.className = 'analytics-consent';
  banner.innerHTML = '<p>Используем анонимную статистику посещений, чтобы улучшать сайт. <a href="/privacy.html">Подробнее</a></p><div><button data-choice="yes">Разрешить</button><button data-choice="no">Не сейчас</button></div>';
  document.body.append(banner);
  banner.addEventListener('click', event => { const choice = event.target.dataset.choice; if (!choice) return; localStorage.setItem('ps_analytics_consent', choice); banner.remove(); if (choice === 'yes') { startMetrika(); trackVisit(); } });
}
analyticsConsent();
document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => trackMetrikaGoal('phone_click', { phone: link.href.replace('tel:', '') })));
