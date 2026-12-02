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
form.addEventListener('submit', event => { event.preventDefault(); form.classList.add('sent'); });

const track = document.querySelector('.material-track');
document.querySelector('.slider-control.prev').addEventListener('click', () => track.scrollBy({ left: -360, behavior: 'smooth' }));
document.querySelector('.slider-control.next').addEventListener('click', () => track.scrollBy({ left: 360, behavior: 'smooth' }));
applyCatalogState();
