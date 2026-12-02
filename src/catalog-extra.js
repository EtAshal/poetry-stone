const catalogLabels = {
  stairs: ['Лестницы', 'Каменная лестница на заказ'],
  panel: ['Панно', 'Декоративное панно из камня'],
  bathroom: ['Санузлы', 'Санузел с отделкой из камня'],
  windowsill: ['Подоконники', 'Подоконник из натурального камня'],
  fireplace: ['Камины', 'Камин из натурального камня'],
  facade: ['Фасады', 'Фасадная облицовка камнем'],
  porch: ['Крыльцо', 'Крыльцо из натурального камня'],
  plinth: ['Цоколь', 'Цоколь из природного камня'],
  tabletop: ['Столешницы', 'Столешница из натурального камня']
};

const extraCatalog = { stairs: 15, panel: 7, bathroom: 13, windowsill: 6, fireplace: 2, facade: 7, porch: 4, plinth: 2, tabletop: 15 };
const extraGallery = document.querySelector('.gallery');

Object.entries(extraCatalog).forEach(([category, count]) => {
  for (let index = 1; index <= count; index += 1) {
    const [label, title] = catalogLabels[category];
    const number = String(index).padStart(2, '0');
    const card = document.createElement('article');
    card.className = `product ${category}`;
    card.innerHTML = `<img loading="lazy" src="/catalog/extended/${category}-${number}.jpg" alt="${title}"/><div class="product-bottom"><div><small>${label}</small><h3>${title}</h3></div><button class="round-action modal-open" data-product="${title}" aria-label="Узнать цену">↗</button></div>`;
    extraGallery.append(card);
  }
});
