import './category-interactions.css';
import { startMetrika, trackMetrikaGoal } from './metrika.js';

const portfolio = (folder, count) => Array.from({ length: count }, (_, index) => `/category/${folder}/${String(index + 1).padStart(2, '0')}.jpg`);
const featuredPortfolio = (folder, count, featured) => {
  const images = portfolio(folder, count);
  const hero = images[featured - 1];
  return [hero, ...images.filter(image => image !== hero)];
};

const categories = {
  fasady: { label: 'Фасады', title: 'Фасады<br /><em>из натурального камня.</em>', text: 'Облицовываем фасады, входные группы, колонны и архитектурные элементы. Подбираем камень под архитектуру дома и условия эксплуатации.', images: featuredPortfolio('facades', 19, 4).filter(image => !['/01.jpg', '/02.jpg', '/03.jpg'].some(removed => image.endsWith(removed))) },
  kaminy: { label: 'Камины и печи', title: 'Камины и печи<br /><em>с характером.</em>', text: 'Создаём каминные группы, порталы и облицовку печей. От идеи и подбора слэба до точной установки на объекте.', images: featuredPortfolio('fireplaces', 23, 16).filter(image => !['/07.jpg', '/11.jpg', '/12.jpg'].some(removed => image.endsWith(removed))) },
  lestnitsy: { label: 'Лестницы', title: 'Лестницы<br /><em>и ступени.</em>', text: 'Ступени, подступенки, площадки и декоративные детали из камня. Собираем лестницу как цельную часть интерьера.', images: portfolio('stairs', 13).filter(image => !image.endsWith('/08.jpg')) },
  panno: { label: 'Панно', title: 'Панно<br /><em>и подсветка.</em>', text: 'Световые и декоративные каменные панно, в которых рисунок материала становится центром пространства.', images: portfolio('panels', 9).filter(image => !image.endsWith('/01.jpg')) },
  podokonniki: { label: 'Подоконники', title: 'Подоконники<br /><em>на точный размер.</em>', text: 'Подоконники и откосы из камня для квартир и загородных домов: аккуратная геометрия, нужный профиль и монтаж.', images: portfolio('windowsills', 11) },
  stoleshnitsy: { label: 'Столешницы', title: 'Столешницы<br /><em>и кухонные зоны.</em>', text: 'Рабочие поверхности, острова, барные стойки и столы из натурального камня. Учитываем вырезы, стыки и рисунок слэба.', images: portfolio('tabletops', 16).filter(image => !['/05.jpg', '/10.jpg'].some(removed => image.endsWith(removed))) },
  sanuzly: { label: 'Санузлы', title: 'Санузлы<br /><em>в камне.</em>', text: 'Столешницы, раковины, полки и облицовка для ванных комнат. Материал подбираем с учётом влажности и сценария использования.', images: featuredPortfolio('bathrooms', 12, 9) },
  kryltso: { label: 'Крыльцо', title: 'Крыльцо<br /><em>и входные группы.</em>', text: 'Ступени, площадки, подиумы и входные группы из камня — надёжные детали, которые встречают дом каждый день.', images: ['/category/porches/hero-03.jpg', ...portfolio('porches', 12).filter(image => !['/01.jpg', '/03.jpg'].some(replaced => image.endsWith(replaced)))] },
  tsokol: { label: 'Цоколь', title: 'Цоколь<br /><em>и каменная защита.</em>', text: 'Облицовываем цоколь и нижнюю часть фасада натуральным камнем — с вниманием к архитектуре, швам и долговечности.', images: portfolio('plinths', 9) }
};

const category = categories[document.body.dataset.category] || categories.fasady;
const otherCategories = Object.entries(categories)
  .filter(([slug]) => slug !== document.body.dataset.category)
  .map(([slug, item]) => `<a href="/${slug}/">${item.label}</a>`)
  .join('');
const gallery = category.images.map((src, index) => `
  <button class="category-gallery__item" type="button" data-image-index="${index}" aria-label="Открыть фото: ${category.label}">
    <img src="${src}" alt="${category.label} из натурального камня — работа Poetry Stone" loading="${index > 1 ? 'lazy' : 'eager'}" />
    <span>Смотреть фото</span>
  </button>`).join('');

document.querySelector('#category-app').innerHTML = `
  <header class="category-topbar">
    <div class="category-topbar__left"><a class="category-logo" href="/#top" aria-label="Poetry Stone — главная"><img src="/brand/poetry-stone-mark.png" alt="" /><span>Poetry Stone</span></a><a class="category-home" href="/#directions"><span aria-hidden="true">←</span> На главную</a></div>
    <nav class="category-nav" aria-label="Навигация"><a class="category-back" href="/#directions">Все направления</a></nav>
    <div class="category-topbar__actions"><a class="category-instagram" href="https://www.instagram.com/poetry.stone?cnvx=MWhhczNoc3lxNXhudQ%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer nofollow" aria-label="Poetry Stone в Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg></a><button class="category-contact" type="button" data-request-open>Обсудить проект</button></div>
  </header>
  <main>
    <section class="category-hero"><img src="${category.images[0]}" alt="" /><div class="category-hero__shade"></div><div class="category-hero__content"><p>Poetry Stone · реализованные работы</p><h1>${category.title}</h1><div><p>${category.text}</p><a href="#gallery">Смотреть работы</a></div></div></section>
    <section class="category-gallery" id="gallery"><div class="category-gallery__heading"><p>Портфолио</p><h2>${category.label}<br /><em>в деталях.</em></h2></div><nav class="category-switcher" aria-label="Другие направления"><div><p>Другие направления</p><span>Выберите, что вас интересует</span></div><div class="category-switcher__links">${otherCategories}</div></nav><div class="category-gallery__grid">${gallery}</div></section>
    <section class="category-cta"><p>Ваш проект</p><h2>Подберём решение<br />из <em>натурального камня.</em></h2><a href="tel:+79654087915">+7 (965) 408-79-15</a><a href="tel:+79166398442">+7 (916) 639-84-42</a><button type="button" data-request-open>Оставить заявку</button></section>
  </main>
  <footer><span>Poetry Stone</span><a href="/privacy.html">Политика данных</a><a href="/consent.html">Согласие</a><a href="/offer.html">Оферта</a><small class="footer-disclaimer">Instagram принадлежит Meta, признанной экстремистской организацией и запрещённой в Российской Федерации.</small><a href="/">Вернуться на главную</a><span>Москва · 2026</span></footer>
  <div class="category-viewer" aria-hidden="true"><div class="category-viewer__card" role="dialog" aria-modal="true" aria-label="Просмотр фотографии"><button class="category-viewer__close" type="button" aria-label="Закрыть">×</button><button class="category-viewer__nav category-viewer__nav--prev" type="button" aria-label="Предыдущее фото">←</button><button class="category-viewer__nav category-viewer__nav--next" type="button" aria-label="Следующее фото">→</button><img class="category-viewer__image" alt="" /><div class="category-viewer__bottom"><div><p>${category.label} · реализованный объект</p><span class="category-viewer__count" aria-live="polite"></span></div><button class="category-viewer__price" type="button" data-request-open>Узнать стоимость</button></div></div></div>
  <div class="category-request" aria-hidden="true"><div class="category-request__card" role="dialog" aria-modal="true" aria-label="Обсудить проект"><button class="category-request__close" type="button" aria-label="Закрыть">×</button><p>Poetry Stone · заявка</p><h2>Обсудим<br /><em>ваш проект.</em></h2><div class="category-request__phones"><a class="category-request__phone" href="tel:+79654087915">+7 (965) 408-79-15</a><a class="category-request__phone" href="tel:+79166398442">+7 (916) 639-84-42</a></div><span>Позвоните нам или оставьте контакты — мы перезвоним.</span><form><label>Ваше имя<input name="name" autocomplete="name" required placeholder="Как к вам обращаться?" /></label><label>Телефон<input name="phone" type="tel" autocomplete="tel" required placeholder="+7 (___) ___-__-__" /></label><label class="category-request__consent"><input name="privacy" type="checkbox" required /> <span>Даю <a href="/consent.html" target="_blank" rel="noopener">согласие на обработку данных</a> и принимаю <a href="/privacy.html" target="_blank" rel="noopener">политику</a>.</span></label><button type="submit">Перезвоните мне</button></form></div></div>`;

const viewer = document.querySelector('.category-viewer');
const viewerImage = viewer.querySelector('.category-viewer__image');
const viewerCount = viewer.querySelector('.category-viewer__count');
const request = document.querySelector('.category-request');
let currentIndex = 0;
let pointerStartX = 0;
function showImage(index) { currentIndex = (index + category.images.length) % category.images.length; viewerImage.src = category.images[currentIndex]; viewerImage.alt = `${category.label} из натурального камня — фото ${currentIndex + 1}`; viewerCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(category.images.length).padStart(2, '0')}`; }
function openViewer(index) { showImage(index); viewer.classList.add('shown'); viewer.setAttribute('aria-hidden', 'false'); document.body.classList.add('viewer-open'); }
function closeViewer() { viewer.classList.remove('shown'); viewer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('viewer-open'); }
function openRequest() { request.classList.add('shown'); request.setAttribute('aria-hidden', 'false'); document.body.classList.add('request-open'); request.querySelector('input')?.focus(); }
function closeRequest() { request.classList.remove('shown'); request.setAttribute('aria-hidden', 'true'); document.body.classList.remove('request-open'); }
document.querySelector('.category-gallery__grid').addEventListener('click', event => { const card = event.target.closest('.category-gallery__item'); if (card) openViewer(Number(card.dataset.imageIndex)); });
viewer.querySelector('.category-viewer__close').addEventListener('click', closeViewer);
viewer.querySelector('.category-viewer__nav--prev').addEventListener('click', () => showImage(currentIndex - 1));
viewer.querySelector('.category-viewer__nav--next').addEventListener('click', () => showImage(currentIndex + 1));
viewer.addEventListener('click', event => { if (event.target === viewer) closeViewer(); });
viewer.addEventListener('pointerdown', event => { pointerStartX = event.clientX; });
viewer.addEventListener('pointerup', event => { if (Math.abs(event.clientX - pointerStartX) > 42) showImage(currentIndex + (event.clientX < pointerStartX ? 1 : -1)); });
document.querySelectorAll('[data-request-open]').forEach(button => button.addEventListener('click', openRequest));
request.querySelector('.category-request__close').addEventListener('click', closeRequest);
request.addEventListener('click', event => { if (event.target === request) closeRequest(); });
request.querySelector('form').addEventListener('submit', async event => { event.preventDefault(); const form = event.currentTarget; const submit = form.querySelector('[type="submit"]'); submit.disabled = true; try { const fields = Object.fromEntries(new FormData(form)); const response = await fetch('/api/lead', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ name:fields.name, phone:fields.phone, privacy:fields.privacy === 'on', product:category.label }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Не удалось отправить заявку.'); form.innerHTML = '<p class="category-request__success">Спасибо! Заявка принята. Мы перезвоним вам в ближайшее время.</p>'; trackMetrikaGoal('lead_submit_success', { category: category.label }); } catch (error) { const message = document.createElement('p'); message.className = 'category-request__success'; message.textContent = `${error.message} Позвоните нам: +7 (965) 408-79-15.`; form.after(message); } finally { submit.disabled = false; } });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeViewer(); closeRequest(); } if (viewer.classList.contains('shown') && event.key === 'ArrowLeft') showImage(currentIndex - 1); if (viewer.classList.contains('shown') && event.key === 'ArrowRight') showImage(currentIndex + 1); });
try {
  if (!sessionStorage.getItem('poetry-stone-call-popup')) {
    window.setTimeout(() => {
      if (!viewer.classList.contains('shown') && !request.classList.contains('shown')) openRequest();
      sessionStorage.setItem('poetry-stone-call-popup', 'shown');
    }, 15000);
  }
} catch { /* The manual form remains available if storage is blocked. */ }

function visitorId() { let id = localStorage.getItem('ps_visitor_id'); if (!id) { id = crypto.randomUUID?.() || `ps-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; localStorage.setItem('ps_visitor_id', id); } return id; }
function trackVisit() { const utmSource = new URLSearchParams(location.search).get('utm_source') || ''; fetch('/api/visit', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ visitorId:visitorId(), path:location.pathname, referrer:document.referrer, utmSource }) }).catch(() => {}); }
function analyticsConsent() { const choice = localStorage.getItem('ps_analytics_consent'); if (choice === 'yes') { startMetrika(); return trackVisit(); } if (choice) return; const banner = document.createElement('aside'); banner.className = 'analytics-consent'; banner.innerHTML = '<p>Используем анонимную статистику посещений, чтобы улучшать сайт. <a href="/privacy.html">Подробнее</a></p><div><button data-choice="yes">Разрешить</button><button data-choice="no">Не сейчас</button></div>'; document.body.append(banner); banner.addEventListener('click', event => { const choice = event.target.dataset.choice; if (!choice) return; localStorage.setItem('ps_analytics_consent', choice); banner.remove(); if (choice === 'yes') { startMetrika(); trackVisit(); } }); }
analyticsConsent();
document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => trackMetrikaGoal('phone_click', { phone: link.href.replace('tel:', '') })));
