const map = L.map("map").setView([28.6448, 77.216721], 13); // Default center point to Delhi, Inida

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

const geocoder = L.Control.Geocoder.nominatim();

document.addEventListener("DOMContentLoaded", async function () {
  const results = await geocoder.geocode(listing.location);

  if (results && results.length > 0) {
    let latlng = results[0].center;

    map.setView(latlng, 13);

    L.marker(latlng).addTo(map).bindPopup("Where you'll be").openPopup();
  }
});
