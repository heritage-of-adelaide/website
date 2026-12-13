const preview = document.querySelector(".record-map-preview");

if (preview && window.L) {
  const latitude = Number(preview.dataset.latitude);
  const longitude = Number(preview.dataset.longitude);
  const zoom = Number(preview.dataset.zoom);

  if (Number.isFinite(latitude) && Number.isFinite(longitude) && Number.isInteger(zoom)) {
    const coordinates = [latitude, longitude];
    preview.hidden = false;

    const map = L.map(preview, {
      minZoom: zoom,
      maxZoom: zoom,
      zoomControl: false,
      dragging: false,
      keyboard: false,
    }).setView(coordinates, zoom);
    map.attributionControl.setPrefix(false);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    }).addTo(map);

    L.marker(coordinates, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "record-map-pin",
        iconSize: [17, 17],
        iconAnchor: [8.5, 14.5],
      }),
    }).addTo(map);
  }
}
