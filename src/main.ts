import './styles.css';
import { mapShapes } from './map-shapes';
import { photos, restaurants } from './restaurants';

const map = document.querySelector<HTMLElement>('#map')!;
const canvas = map.querySelector('canvas')!;
const context = canvas.getContext('2d')!;
const pins = document.querySelector<HTMLElement>('#pins')!;
const cities = document.querySelector<HTMLElement>('#cities')!;
const card = document.querySelector<HTMLElement>('#restaurant')!;
const zoomIn = document.querySelector<HTMLButtonElement>('#zoom-in')!;
const zoomOut = document.querySelector<HTMLButtonElement>('#zoom-out')!;
const reset = document.querySelector<HTMLButtonElement>('#reset')!;
const mapPaths = mapShapes.map(shape => new Path2D(shape));
const tabs = ['Overview', 'Sample menu', 'The chef'] as const;
type Tab = typeof tabs[number];

const frame = { west: -18, east: 34, north: 63, south: 34 };
let zoom = 1;
let panX = 0;
let panY = 0;
let drag: { id: number; x: number; y: number; panX: number; panY: number } | undefined;
let restaurant = restaurants[0]!;
let activeTab: Tab = 'Overview';

const controls = restaurants.map((place, index) => {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = 'pin';
  pin.dataset.city = place.id;
  pin.setAttribute('aria-label', `${place.name}, ${place.city}`);
  pin.innerHTML = `<span class="star" aria-hidden="true">✷</span><span class="pin-label" aria-hidden="true">${place.city}</span>`;
  pins.append(pin);

  const city = document.createElement('button');
  city.type = 'button';
  city.innerHTML = `<span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span> ${place.city}`;
  cities.append(city);

  for (const button of [pin, city]) {
    button.addEventListener('click', () => {
      if (restaurant !== place) {
        history.pushState(null, '', `#${place.id}`);
        select(place);
      }
      if (matchMedia('(max-width: 760px)').matches) {
        card.focus({ preventScroll: true });
        card.scrollIntoView({ block: 'start' });
      }
    });
  }
  return { place, pin, city };
});

function select(place: typeof restaurant) {
  restaurant = place;
  activeTab = 'Overview';
  for (const item of controls) {
    for (const button of [item.pin, item.city]) {
      button.setAttribute('aria-pressed', String(item.place === place));
    }
  }

  card.innerHTML = `
    <div class="card-top">
      <div class="location"><span class="eyebrow">${place.city}, ${place.country}</span><span class="award"><span aria-hidden="true">✷</span> 1 MICHELIN STAR</span></div>
      <h2 id="restaurant-title">${place.name}</h2>
      <p class="cuisine">${place.style}</p>
    </div>
    <div class="tab-list" role="tablist" aria-label="About ${place.name}">
      ${tabs.map((tab, i) => `<button role="tab" id="tab-${i}" aria-controls="place-panel" type="button">${tab}</button>`).join('')}
    </div>
    <div class="panel" id="place-panel" role="tabpanel" tabindex="0"></div>
    <div class="card-links">
      <a href="${place.website}" target="_blank" rel="noopener noreferrer">Restaurant site <span aria-hidden="true">↗</span></a>
      <a href="${place.michelin}" target="_blank" rel="noopener noreferrer">MICHELIN Guide <span aria-hidden="true">↗</span></a>
    </div>
  `;

  const tabButtons = [...card.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => showTab(tabs[index]!));
    button.addEventListener('keydown', event => {
      const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = (target + tabs.length) % tabs.length;
      showTab(tabs[next]!);
      tabButtons[next]!.focus();
    });
  });
  showTab(activeTab);
}

function showTab(tab: Tab) {
  activeTab = tab;
  const index = tabs.indexOf(activeTab);
  card.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((button, i) => {
    button.setAttribute('aria-selected', String(i === index));
    button.tabIndex = i === index ? 0 : -1;
  });
  const panel = card.querySelector<HTMLElement>('#place-panel')!;
  panel.setAttribute('aria-labelledby', `tab-${index}`);
  const place = restaurant;
  const content = {
    Overview: `<p>${place.overview}</p><p class="address"><span aria-hidden="true">⌖</span> ${place.address}</p>`,
    'Sample menu': `<p class="menu-note">${place.menuLabel}</p><ul class="menu">${place.menu.map(item => `<li>${item}</li>`).join('')}</ul>
    ${place.menuNote ? `<p class="menu-note">${place.menuNote}</p>` : ''}
    <a class="source" href="${place.menuSource}" target="_blank" rel="noopener noreferrer">Restaurant menu &amp; information ↗</a>`,
    'The chef': `<h3>${place.chef}</h3><p>${place.profile}</p>`,
  };
  panel.innerHTML = content[tab];
}

const labelPlaces = [
  { text: 'ATLANTIC OCEAN', lon: -13.1, lat: 46.7, sea: true },
  { text: 'NORTH SEA', lon: 3.8, lat: 56.9, sea: true },
  { text: 'MEDITERRANEAN SEA', lon: 9.9, lat: 36.3, sea: true },
  { text: 'FRANCE', lon: 2.5, lat: 46.1 },
  { text: 'SPAIN', lon: -4.5, lat: 40.1 },
  { text: 'GERMANY', lon: 10.1, lat: 51.3 },
  { text: 'POLAND', lon: 19.9, lat: 50.1 },
  { text: 'ITALY', lon: 12.1, lat: 43.5 },
  { text: 'SWEDEN', lon: 17.4, lat: 60.2 },
  { text: 'UKRAINE', lon: 29, lat: 49.8 },
];

function renderMap() {
  const { clientWidth: width, clientHeight: height } = map;
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const sx = width * zoom / (frame.east - frame.west);
  const sy = height * zoom / (frame.north - frame.south);
  const originX = -frame.west * sx - width * (zoom - 1) / 2 + panX;
  const originY = frame.north * sy - height * (zoom - 1) / 2 + panY;
  const x = (lon: number) => originX + lon * sx;
  const y = (lat: number) => originY - lat * sy;

  const water = context.createLinearGradient(0, 0, width, height);
  water.addColorStop(0, '#243f38');
  water.addColorStop(1, '#172e2a');
  context.fillStyle = water;
  context.fillRect(0, 0, width, height);

  context.save();
  context.translate(originX, originY);
  context.scale(sx, -sy);
  context.fillStyle = '#d6c6a0';
  context.strokeStyle = '#9b8a67';
  context.lineWidth = .8 / Math.min(sx, sy);
  for (const path of mapPaths) {
    context.fill(path, 'evenodd');
    context.stroke(path);
  }
  context.restore();

  context.strokeStyle = 'rgba(125, 111, 82, .23)';
  context.setLineDash([2, 4]);
  context.beginPath();
  for (let lon = -50; lon <= 60; lon += 5) {
    context.moveTo(x(lon), 0);
    context.lineTo(x(lon), height);
  }
  for (let lat = 10; lat <= 80; lat += 5) {
    context.moveTo(0, y(lat));
    context.lineTo(width, y(lat));
  }
  context.stroke();
  context.setLineDash([]);

  context.textAlign = 'center';
  for (const label of labelPlaces) {
    if (width < 400 && !label.sea) continue;
    context.font = label.sea ? 'italic 10px Georgia' : '600 8px system-ui';
    context.letterSpacing = label.sea ? '2px' : '1.8px';
    context.fillStyle = label.sea ? '#b5c4ad' : '#655943';
    context.fillText(label.text, x(label.lon), y(label.lat));
  }
  context.letterSpacing = '0px';

  for (const { place, pin } of controls) {
    const left = x(place.lon);
    const top = y(place.lat);
    pin.style.left = `${left}px`;
    pin.style.top = `${top}px`;
    pin.hidden = left < 16 || left > width - 16 || top < 16 || top > height - 16;
  }
  zoomIn.disabled = zoom >= 2.75;
  zoomOut.disabled = zoom <= 1;
  map.classList.toggle('zoomed', zoom > 1);
}

function clampPan() {
  const maxX = map.clientWidth * (zoom - 1) / 2;
  const maxY = map.clientHeight * (zoom - 1) / 2;
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
}

function changeZoom(next: number) {
  const previous = zoom;
  zoom = Math.max(1, Math.min(2.75, next));
  panX *= zoom / previous;
  panY *= zoom / previous;
  clampPan();
  renderMap();
}

zoomIn.addEventListener('click', () => changeZoom(zoom + .35));
zoomOut.addEventListener('click', () => changeZoom(zoom - .35));
reset.addEventListener('click', () => changeZoom(1));

canvas.addEventListener('pointerdown', event => {
  if (zoom === 1 || event.button !== 0 || drag) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panX, panY };
  canvas.setPointerCapture(event.pointerId);
  map.classList.add('dragging');
});
canvas.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return;
  panX = drag.panX + event.clientX - drag.x;
  panY = drag.panY + event.clientY - drag.y;
  clampPan();
  renderMap();
});
canvas.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return;
  drag = undefined;
  map.classList.remove('dragging');
});
new ResizeObserver(() => {
  clampPan();
  renderMap();
}).observe(map);

function selectFromHash() {
  const id = location.hash.slice(1);
  const place = restaurants.find(item => item.id === id);
  if (place) select(place);
  else if (!id) select(restaurants[0]!);
}
window.addEventListener('popstate', selectFromHash);
select(restaurants[0]!);
selectFromHash();

document.querySelector<HTMLElement>('#photos')!.innerHTML = photos.map(photo => `
  <figure>
    <a class="photo-frame" href="${photo.source}" target="_blank" rel="noopener noreferrer" aria-label="View ${photo.label.toLowerCase()} photo on Unsplash">
      <img src="${photo.file}" alt="${photo.alt}" loading="lazy" decoding="async">
    </a>
    <figcaption><span>${photo.label}</span><a href="${photo.source}" target="_blank" rel="noopener noreferrer">${photo.credit} / Unsplash ↗</a></figcaption>
  </figure>
`).join('');
