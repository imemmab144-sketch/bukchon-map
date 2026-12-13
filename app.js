const locations = [
  {
    name: "Gye-dong 105",
    address: "105 Gye-dong, Jongno-gu, Seoul, South Korea",
    coordinates: [37.5807, 126.9854],
    search: "105 Gye-dong, Jongno-gu, Seoul, South Korea",
    photos: ["fieldwork-01.jpg", "fieldwork-02.jpg"],
    still: "film-still-01.jpg",
    analysis: "The film title, selected frame, and scene analysis will be added alongside the supplied still. This note is intentionally left open rather than inventing a film reading."
  },
  {
    name: "Hwa-dong 2",
    address: "2 Hwa-dong, Jongno-gu, Seoul, South Korea",
    coordinates: [37.5791, 126.9822],
    search: "2 Hwa-dong, Jongno-gu, Seoul, South Korea",
    photos: ["fieldwork-03.jpg", "fieldwork-04.jpg"],
    still: "film-still-02.jpg",
    analysis: "The film title, selected frame, and scene analysis will be added alongside the supplied still. This note is intentionally left open rather than inventing a film reading."
  },
  {
    name: "Sogyeok-dong 62",
    address: "62 Sogyeok-dong, Jongno-gu, Seoul, South Korea",
    coordinates: [37.5799, 126.9811],
    search: "62 Sogyeok-dong, Jongno-gu, Seoul, South Korea",
    photos: ["fieldwork-05.jpg", "fieldwork-06.jpg"],
    still: "film-still-03.jpg",
    analysis: "The film title, selected frame, and scene analysis will be added alongside the supplied still. This note is intentionally left open rather than inventing a film reading."
  },
  {
    name: "Yunboseon-gil",
    address: "Yunboseon-gil, Jongno-gu, Seoul, South Korea",
    coordinates: [37.5777, 126.9850],
    search: "Yunboseon-gil, Jongno-gu, Seoul, South Korea",
    photos: ["fieldwork-07.jpg", "fieldwork-08.jpg"],
    still: "film-still-04.jpg",
    analysis: "The film title, selected frame, and scene analysis will be added alongside the supplied still. This note is intentionally left open rather than inventing a film reading."
  }
];

const mapElement = document.querySelector("#map");
const fallback = document.querySelector("#map-fallback");
const photoGrid = document.querySelector("#photo-grid");
const stillCard = document.querySelector("#still-card");
const imageDirectory = "assets/";
let map;
let markers = [];
let selectedIndex = 0;

function makeImageSlot(filename, label, alt, isFilm = false) {
  const frame = document.createElement("div");
  frame.className = `image-slot${isFilm ? " is-film" : ""}`;
  const placeholder = document.createElement("div");
  placeholder.className = "image-placeholder";
  placeholder.innerHTML = `<span class="placeholder-icon" aria-hidden="true">✳</span><span class="placeholder-label">${label}<br>Awaiting supplied image</span>`;
  frame.append(placeholder);

  const image = new Image();
  image.src = `${imageDirectory}${filename}`;
  image.alt = alt;
  image.onload = () => {
    placeholder.remove();
    frame.prepend(image);
  };
  image.onerror = () => image.remove();
  return frame;
}

function renderLocation(index) {
  selectedIndex = index;
  const location = locations[index];
  const number = String(index + 1).padStart(2, "0");

  document.querySelector("#location-count").textContent = `LOCATION ${number} — 04`;
  document.querySelector("#asset-set-name").textContent = number;
  document.querySelector("#location-title").textContent = location.name;
  document.querySelector("#location-address").textContent = location.address;
  document.querySelector("#external-map-link").href =
    `https://www.openstreetmap.org/search?query=${encodeURIComponent(location.search)}`;
  document.querySelector("#analysis-copy").textContent = location.analysis;

  photoGrid.replaceChildren();
  location.photos.forEach((filename, photoIndex) => {
    const figure = document.createElement("figure");
    figure.className = "photo-card";
    figure.append(makeImageSlot(
      filename,
      `Original photograph ${index * 2 + photoIndex + 1}`,
      `Original fieldwork photograph ${photoIndex + 1} at ${location.address}`
    ));
    const caption = document.createElement("figcaption");
    caption.textContent = `Field photograph ${index * 2 + photoIndex + 1} · ${location.name}`;
    figure.append(caption);
    photoGrid.append(figure);
  });

  stillCard.replaceChildren(
    makeImageSlot(
      location.still,
      `Black-and-white film still ${number}`,
      `Black-and-white film still paired with ${location.address}`,
      true
    )
  );
  const stillCaption = document.createElement("figcaption");
  stillCaption.textContent = `Film still ${number} · title and scene details to be added`;
  stillCard.append(stillCaption);

  document.querySelectorAll(".location-choice").forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
  markers.forEach((marker, markerIndex) => {
    const element = marker.getElement();
    if (element) element.classList.toggle("is-active", markerIndex === index);
  });

  if (map) {
    map.flyTo(location.coordinates, Math.max(map.getZoom(), 16), { duration: 0.45 });
  }
}

document.querySelectorAll(".location-choice").forEach((button) => {
  button.addEventListener("click", () => renderLocation(Number(button.dataset.location)));
});

if (window.L) {
  map = L.map(mapElement, { scrollWheelZoom: false }).setView([37.5795, 126.9836], 16);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).addTo(map);

  markers = locations.map((location, index) => {
    const icon = L.divIcon({
      className: "location-pin",
      html: `<span class="pin-core">${String(index + 1).padStart(2, "0")}</span>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
    const marker = L.marker(location.coordinates, { icon, title: location.address, alt: `Location ${index + 1}: ${location.address}` })
      .addTo(map)
      .bindTooltip(location.name);
    marker.on("click", () => renderLocation(index));
    return marker;
  });
  renderLocation(0);
} else {
  fallback.hidden = false;
  mapElement.setAttribute("aria-label", "Map library unavailable. Use the location list or OpenStreetMap search links.");
  document.querySelectorAll(".location-choice").forEach((button, index) => {
    const link = document.createElement("a");
    link.className = "location-choice map-search-link";
    link.href = `https://www.openstreetmap.org/search?query=${encodeURIComponent(locations[index].search)}`;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = button.innerHTML;
    button.replaceWith(link);
  });
  renderLocation(0);
}
