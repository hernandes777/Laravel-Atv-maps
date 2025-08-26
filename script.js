// Inicializa o mapa (posição inicial: Espanha)
const map = L.map('map').setView([40.4168, -3.7038], 5);

// Camada de mapa bonita
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

let userMarker;
let destinoMarker;
let routingControl;

// Botão: localizar usuário
document.getElementById('btnMinhaLocalizacao').addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('Geolocalização não suportada.');
    return;
  }
  navigator.geolocation.getCurrentPosition(pos => {
    const coords = [pos.coords.latitude, pos.coords.longitude];
    if (userMarker) map.removeLayer(userMarker);
    userMarker = L.marker(coords, {title: "Você"}).addTo(map)
                  .bindPopup("📍 Você está aqui!").openPopup();
    map.setView(coords, 12);
  });
});

// Clique no mapa para escolher destino
map.on('click', function(e) {
  if (!userMarker) {
    return alert("Clique em 'Ir para minha localização' primeiro!");
  }

  const coords = e.latlng;

  if (destinoMarker) map.removeLayer(destinoMarker);
  destinoMarker = L.marker(coords, {title: "Destino"}).addTo(map)
                   .bindPopup("🎯 Seu destino").openPopup();

  if (routingControl) {
    map.removeControl(routingControl);
  }

  routingControl = L.Routing.control({
    waypoints: [
      userMarker.getLatLng(),
      coords
    ],
    routeWhileDragging: false,
    createMarker: () => null,
    lineOptions: { styles: [{color: '#ff4081', weight: 5}] }
  }).addTo(map);

  map.setView(coords, 8);
});
