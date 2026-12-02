const projectGallery = document.querySelector('.gallery');
const projectFilters = document.querySelector('.filters');

const projectTitles = [
  'Фасад с каменной отделкой', 'Архитектурная каменная работа', 'Облицовка частного дома',
  'Натуральный камень в экстерьере', 'Лестница и каменные стены', 'Фасадная облицовка',
  'Камень в архитектуре дома', 'Парадная каменная лестница', 'Входная группа из камня',
  'Экстерьер с каменной отделкой', 'Архитектурная облицовка', 'Мраморная лестница',
  'Изделия из натурального камня', 'Камин с резным декором', 'Лестница в частном интерьере',
  'Фасад и входная группа', 'Каменная отделка интерьера', 'Проект с натуральным камнем',
  'Детали каменной лестницы', 'Интерьерная каменная работа', 'Изделие из камня на заказ',
  'Современная каменная отделка', 'Натуральный камень в интерьере', 'Каменная облицовка объекта',
  'Детали реализованного проекта', 'Интерьер с каменной отделкой', 'Каминная группа из камня',
  'Каменные работы в интерьере', 'Изделия из камня для дома', 'Натуральный камень в интерьере',
  'Современный каменный интерьер', 'Реализованный каменный объект', 'Каменная отделка на заказ',
  'Детали премиального интерьера', 'Новый проект из камня', 'Камень в современном пространстве'
];

// Кадры с браком или из другого объекта.
const omittedProjectPhotos = {
  7: [0, 1],
  11: [0],
  16: [2],
  26: [3],
  29: [1],
  34: [0],
  35: [2]
};

const projects = projectTitles.map((title, index) => {
  const projectNumber = String(index + 1).padStart(2, '0');
  return {
    title,
    kind: 'project',
    images: Array.from({ length: 4 }, (_, imageIndex) => `/projects/project-${projectNumber}-${String(imageIndex + 1).padStart(2, '0')}.jpg`)
      .filter((_, imageIndex) => !omittedProjectPhotos[index]?.includes(imageIndex))
  };
});

const collectionTitles = {
  fireplace: 'Камины и печки из натурального камня',
  stairs: 'Лестницы из натурального камня',
  panel: 'Панно и декоративные вставки',
  windowsill: 'Подоконники из камня',
  tabletop: 'Столешницы из камня',
  bathroom: 'Камень в ванных комнатах',
  facade: 'Фасады из натурального камня',
  porch: 'Входные группы из камня',
  plinth: 'Цоколи и архитектурные детали'
};

function cardMarkup(project, index, label) {
  return `<button class="project-cover project-open" type="button" data-project-index="${index}" aria-label="Открыть фотографии: ${project.title}"><img loading="lazy" src="${project.images[0]}" alt="${project.title}"/><span class="project-count">${project.images.length} фото</span><span class="project-view">Смотреть ракурсы</span></button><div class="product-bottom"><div><small>${label}</small><h3>${project.title}</h3></div><button class="round-action modal-open" data-product="${project.title}" aria-label="Узнать цену">↗</button></div>`;
}

// Бывшие одиночные карточки собираем исключительно в тематические подборки.
// Так разные объекты не выдаются за один реализованный проект.
const legacyCards = [...projectGallery.querySelectorAll('.product')];
Object.entries(collectionTitles).forEach(([category, collectionTitle]) => {
  const cards = legacyCards.filter(card => card.classList.contains(category));
  const cardGroups = [];
  for (let start = 0; start < cards.length; start += 3) cardGroups.push(cards.slice(start, start + 3));
  if (cardGroups.length > 1 && cardGroups.at(-1).length === 1) {
    cardGroups.at(-2).push(cardGroups.pop()[0]);
  }
  cardGroups.forEach(sourceCards => {
    const collection = {
      title: `${collectionTitle} — подборка`,
      kind: 'collection',
      images: sourceCards.map(card => card.querySelector('img').getAttribute('src'))
    };
    const collectionIndex = projects.push(collection) - 1;
    const firstCard = sourceCards[0];
    firstCard.className = `product legacy-collection ${category}`;
    firstCard.innerHTML = cardMarkup(collection, collectionIndex, 'Подборка работ');
    sourceCards.slice(1).forEach(card => card.remove());
  });
});

// Каждый архивный кадр отнесён к реальному виду работ, а не к техническому
// разделу «Архив». Номера соответствуют файлам archive-001.jpg — archive-160.jpg.
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index);
const archiveCategoryByImage = {
  fireplace: [...range(1, 12), ...range(14, 18), ...range(20, 21), ...range(23, 25), ...range(27, 31), ...range(33, 35)],
  facade: [26, ...range(36, 57), 59, 60, ...range(61, 67), 70, 71, 73, 75, 76, 79, 80, ...range(87, 90), 94, 95, 100, 103, ...range(106, 108), 111, 113, 124, 125],
  stairs: [58, 68, 69, 72, 81, 82, 84, 85, 91, 97, 102, 104, 105, 109, 110, 112, ...range(119, 122), 126, 128, ...range(130, 131), ...range(136, 137), ...range(140, 141), 145, 146, 149, 154, ...range(157, 159)],
  porch: [74, 77, 78, 83, 86, 92, 96, 107, 129, 138, 147, 155, 160],
  tabletop: [93, 98, 99, 114, 116, 123, 127, 139, ...range(142, 144), 152],
  panel: [13, 22, 32, 115, ...range(117, 118), ...range(132, 134), 148, 150],
  bathroom: [135, 151, 153, 156]
};
const archiveTitles = {
  fireplace: 'Камины и печки из натурального камня',
  facade: 'Фасад и архитектурный декор из камня',
  stairs: 'Каменная лестница',
  porch: 'Крыльцо и входная группа из камня',
  tabletop: 'Столешницы и изделия из камня',
  panel: 'Панно и декоративная отделка камнем',
  bathroom: 'Санузел с каменной отделкой'
};
const archiveLabel = {
  fireplace: 'Камины и печки', facade: 'Фасады', stairs: 'Лестницы', porch: 'Крыльцо',
  tabletop: 'Столешницы', panel: 'Панно', bathroom: 'Санузлы'
};
const archiveImageCategory = new Map(
  Object.entries(archiveCategoryByImage).flatMap(([category, images]) => images.map(image => [image, category]))
);
const omittedArchivePhotos = [19, 101];
const archiveImageNumbers = range(1, 160).filter(imageNumber => !omittedArchivePhotos.includes(imageNumber));
if (archiveImageCategory.size !== archiveImageNumbers.length) throw new Error('Не все архивные фотографии распределены по категориям');
const archiveStart = projects.length;
const archiveWorks = archiveImageNumbers.map(imageNumber => {
  const category = archiveImageCategory.get(imageNumber);
  return {
    title: archiveTitles[category],
    kind: 'archiveWork',
    category,
    label: archiveLabel[category],
    images: [`/archive/archive-${String(imageNumber).padStart(3, '0')}.jpg`]
  };
});
projects.push(...archiveWorks);

projectFilters.insertAdjacentHTML('beforeend', `<button data-filter="project">Проекты <span>${projectTitles.length}</span></button>`);
const projectFragment = document.createDocumentFragment();
projects.slice(0, projectTitles.length).forEach((project, index) => {
  const card = document.createElement('article');
  const projectCategory = index === 13 ? 'fireplace' : index === 26 ? 'stairs' : '';
  card.className = `product project${projectCategory ? ` ${projectCategory}` : ''}`;
  card.innerHTML = cardMarkup(project, index, 'Реализованный объект');
  projectFragment.append(card);
});
projectGallery.prepend(projectFragment);

const archiveFragment = document.createDocumentFragment();
archiveWorks.forEach((project, index) => {
  const card = document.createElement('article');
  card.className = `product ${project.category}`;
  card.innerHTML = cardMarkup(project, archiveStart + index, project.label);
  archiveFragment.append(card);
});
projectGallery.append(archiveFragment);

const allCount = document.querySelector('.filters button[data-filter="all"] span');
if (allCount) allCount.textContent = projectGallery.querySelectorAll('.product').length;

document.body.insertAdjacentHTML('beforeend', `<div class="project-viewer" aria-hidden="true"><div class="project-viewer-card" role="dialog" aria-modal="true" aria-label="Фотографии проекта"><button class="project-viewer-close" type="button" aria-label="Закрыть">×</button><div class="project-viewer-media"><button class="project-nav project-prev" type="button" aria-label="Предыдущее фото">←</button><img class="project-viewer-image" alt=""/><button class="project-nav project-next" type="button" aria-label="Следующее фото">→</button></div><div class="project-viewer-bottom"><div><p class="eyebrow project-viewer-type">Реализованный объект</p><h2 class="project-viewer-title"></h2></div><button class="dark-button project-request" type="button">Узнать стоимость</button></div><div class="project-thumbnails"></div></div></div>`);

const projectViewer = document.querySelector('.project-viewer');
const projectViewerImage = projectViewer.querySelector('.project-viewer-image');
const projectViewerTitle = projectViewer.querySelector('.project-viewer-title');
const projectViewerType = projectViewer.querySelector('.project-viewer-type');
const projectThumbnails = projectViewer.querySelector('.project-thumbnails');
let activeProject = null;
let activeImage = 0;

function renderProjectImage() {
  const project = projects[activeProject];
  projectViewerImage.src = project.images[activeImage];
  projectViewerImage.alt = `${project.title}, фото ${activeImage + 1}`;
  projectThumbnails.querySelectorAll('button').forEach((button, index) => button.classList.toggle('active', index === activeImage));
}

function closeProjectViewer() {
  projectViewer.classList.remove('shown');
  projectViewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}

function openProjectViewer(index) {
  activeProject = index;
  activeImage = 0;
  const project = projects[index];
  projectViewerTitle.textContent = project.title;
  projectViewerType.textContent = project.kind === 'collection' ? 'Подборка работ' : project.kind === 'archiveWork' ? project.label : 'Реализованный объект';
  projectThumbnails.innerHTML = project.images.map((image, imageIndex) => `<button type="button" data-image-index="${imageIndex}" aria-label="Фото ${imageIndex + 1}"><img src="${image}" alt=""/></button>`).join('');
  renderProjectImage();
  projectViewer.classList.add('shown');
  projectViewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
}

document.addEventListener('click', event => {
  const opener = event.target.closest('.project-open');
  if (opener) openProjectViewer(Number(opener.dataset.projectIndex));
});
projectViewer.querySelector('.project-viewer-close').addEventListener('click', closeProjectViewer);
projectViewer.addEventListener('click', event => { if (event.target === projectViewer) closeProjectViewer(); });
projectViewer.querySelector('.project-prev').addEventListener('click', () => {
  const imageCount = projects[activeProject].images.length;
  activeImage = (activeImage + imageCount - 1) % imageCount;
  renderProjectImage();
});
projectViewer.querySelector('.project-next').addEventListener('click', () => {
  const imageCount = projects[activeProject].images.length;
  activeImage = (activeImage + 1) % imageCount;
  renderProjectImage();
});
projectThumbnails.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) {
    activeImage = Number(button.dataset.imageIndex);
    renderProjectImage();
  }
});
projectViewer.querySelector('.project-request').addEventListener('click', () => {
  const trigger = document.querySelector('.header .modal-open');
  trigger.dataset.product = projects[activeProject].title;
  closeProjectViewer();
  trigger.click();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && projectViewer.classList.contains('shown')) closeProjectViewer(); });
