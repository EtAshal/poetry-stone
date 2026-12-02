const veneziaMaterials = [
  ['Granit', 'Гранит'], ['Mramor', 'Мрамор'], ['Kvartsit', 'Кварцит'], ['Oniks', 'Оникс'],
  ['Travertin', 'Травертин'], ['Labradorit', 'Лабрадорит'], ['Izvestnyak', 'Известняк'],
  ['Agat', 'Агат'], ['Ametist', 'Аметист'], ['Peschanik', 'Песчаник']
];

const materialExtraTrack = document.querySelector('.material-track');
veneziaMaterials.forEach(([file, name], index) => {
  const card = document.createElement('article');
  card.className = 'material-card';
  card.innerHTML = `<img loading="lazy" src="/materials/venezia/${file}.jpg" alt="${name} — Venezia Stone"/><div><small>${String(index + 7).padStart(2, '0')} / Venezia Stone</small><h3>${name}</h3></div>`;
  materialExtraTrack.append(card);
});
