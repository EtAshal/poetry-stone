const modal = document.querySelector('.modal');
const form = document.querySelector('#lead-form');
const requestFor = document.querySelector('.request-for b');
const productInput = form.querySelector('[name="product"]');
const gallery = document.querySelector('.gallery');
const loadMore = document.querySelector('.load-more');
let activeFilter = 'all';
let expanded = false;

function openModal(product = 'индивидуальный проект') {
  requestFor.textContent = product;
  productInput.value = product;
  modal.classList.add('shown');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  setTimeout(() => form.querySelector('input:not([type="hidden"])').focus(), 180);
}
function closeModal() { modal.classList.remove('shown'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); }
function visibleLimit() { return window.matchMedia('(max-width: 720px)').matches ? 4 : 6; }
function applyCatalogState() {
  const cards = [...gallery.querySelectorAll('.product')].filter(card => activeFilter === 'all' || card.classList.contains(activeFilter));
  gallery.querySelectorAll('.product').forEach(card => {
    const matches = cards.includes(card);
    const overLimit = cards.indexOf(card) >= visibleLimit();
    card.classList.toggle('hidden', !matches || (!expanded && overLimit));
  });
  const hasMore = cards.length > visibleLimit();
  loadMore.hidden = !hasMore;
  loadMore.innerHTML = expanded ? 'Свернуть каталог <span>↑</span>' : `Показать ещё ${cards.length - visibleLimit()} работ <span>↓</span>`;
}

document.querySelectorAll('.modal-open').forEach(button => button.addEventListener('click', () => openModal(button.dataset.product)));
document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  expanded = false;
  document.querySelectorAll('.filters button').forEach(item => item.classList.toggle('active', item === button));
  applyCatalogState();
}));
loadMore.addEventListener('click', () => { expanded = !expanded; applyCatalogState(); if (!expanded) gallery.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
window.addEventListener('resize', applyCatalogState);
form.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  try {
    const data = Object.fromEntries(new FormData(form));
    const response = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, privacy: form.elements.privacy.checked }) });
    if (!response.ok) throw new Error();
    form.classList.add('sent');
  } catch {
    alert('Не удалось отправить заявку. Позвоните нам по номеру +7 (965) 408-79-15.');
  } finally { submit.disabled = false; }
});

function visitorId() {
  let id = localStorage.getItem('ps_visitor_id');
  if (!id) { id = crypto.randomUUID(); localStorage.setItem('ps_visitor_id', id); }
  return id;
}
function trackVisit() {
  const utmSource = new URLSearchParams(location.search).get('utm_source') || '';
  fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorId: visitorId(), path: location.pathname, referrer: document.referrer, utmSource }) }).catch(() => {});
}
function analyticsConsent() {
  const choice = localStorage.getItem('ps_analytics_consent');
  if (choice === 'yes') return trackVisit();
  if (choice) return;
  const banner = document.createElement('aside');
  banner.className = 'analytics-consent';
  banner.innerHTML = '<p>Мы используем анонимную статистику посещений, чтобы понимать, откуда приходят пользователи. <a href="/privacy.html">Подробнее</a></p><div><button data-choice="yes">Разрешить</button><button data-choice="no">Не сейчас</button></div>';
  document.body.append(banner);
  banner.addEventListener('click', event => {
    const choice = event.target.dataset.choice;
    if (!choice) return;
    localStorage.setItem('ps_analytics_consent', choice);
    banner.remove();
    if (choice === 'yes') trackVisit();
  });
}
analyticsConsent();

const track = document.querySelector('.material-track');
document.querySelector('.slider-control.prev').addEventListener('click', () => track.scrollBy({ left: -360, behavior: 'smooth' }));
document.querySelector('.slider-control.next').addEventListener('click', () => track.scrollBy({ left: 360, behavior: 'smooth' }));
applyCatalogState();
