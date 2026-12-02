const additionalMaterials = [
  ['atlantic-white', 'Atlantic White'], ['avocatus', 'Avocatus'], ['bianco-namibia', 'Bianco Namibia'],
  ['calacatta-lux', 'Calacatta Lux'], ['calacatta-nova', 'Calacatta Nova'], ['crema-marfil', 'Crema Marfil'],
  ['cristallo', 'Cristallo'], ['daino-reale', 'Daino Reale'], ['dark-emperador', 'Dark Emperador'],
  ['emperador-light', 'Emperador Light'], ['india-green', 'India Green'], ['infinity-brown', 'Infinity Brown'],
  ['majestic', 'Majestic'], ['nero-assoluto', 'Nero Assoluto'], ['nero-marquina', 'Nero Marquina'],
  ['ocean-fantasy', 'Ocean Fantasy'], ['pacific-white', 'Pacific White'], ['patagonia-ice', 'Patagonia Ice'],
  ['patagonia', 'Patagonia'], ['perla-elegance', 'Perla Elegance'], ['taj-mahal', 'Taj Mahal'],
  ['thassos-pure-white', 'Thassos Pure White'], ['tundra-blue', 'Tundra Blue'], ['volakas', 'Volakas'], ['white-pearl', 'White Pearl']
];
const materialExtraTrack = document.querySelector('.material-track');
additionalMaterials.forEach(([file, name], index) => {
  const card = document.createElement('article');
  card.className = 'material-card';
  card.innerHTML = `<img loading="lazy" src="/materials/collection/${file}.jpg" alt="Камень ${name}"/><div><small>${String(index + 7).padStart(2, '0')} / Коллекция камня</small><h3>${name}</h3></div>`;
  materialExtraTrack.append(card);
});
