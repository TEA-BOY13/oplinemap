let map;
let routeLine;
let markers = [];

window.initMap = function() {
  const campusCenter = { lat: 12.2560, lng: 11.8095 };

  map = new google.maps.Map(document.getElementById('map'), {
    center: campusCenter,
    zoom: 17,
    mapTypeId: 'roadmap',
    streetViewControl: false,
    mapTypeControl: false
  });

  addCampusMarkers(window.campusLocations);
  initUI();
};

// Initialize UI controls (selectors, buttons) independent of map loading
function initUI() {
  if (window.campusLocations && typeof window.populateLocationSelectors === 'function') {
    window.populateLocationSelectors(window.campusLocations);
  }
  try {
    setupRouteButton();
    setupFullMapButton();
    updateOnlineStatus();
    registerServiceWorker();
  } catch (e) {
    // If elements are missing or functions not available yet, ignore silently
  }
}

// Ensure selectors and controls are available even if Maps API fails to load
document.addEventListener('DOMContentLoaded', () => {
  initUI();
});

function addCampusMarkers(locations) {
  const icon = {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 6,
    fillColor: '#004aad',
    fillOpacity: 1,
    strokeWeight: 1,
    strokeColor: '#ffffff'
  };

  markers.forEach(marker => marker.setMap(null));
  markers = [];

  locations.forEach(location => {
    const marker = new google.maps.Marker({
      position: { lat: location.lat, lng: location.lng },
      map,
      title: location.name,
      icon
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `<strong>${location.name}</strong><br>${location.type}`
    });

    marker.addListener('click', () => infoWindow.open(map, marker));
    markers.push(marker);
  });
}

function setupRouteButton() {
  const button = document.getElementById('routeButton');
  if (!button) return;

  button.addEventListener('click', () => {
    const startId = document.getElementById('startSelect').value;
    const endId = document.getElementById('endSelect').value;
    const routeMessage = document.getElementById('routeMessage');

    if (startId === endId) {
      routeMessage.textContent = 'Start and destination cannot be the same.';
      routeMessage.classList.add('message--error');
      return;
    }

    routeMessage.textContent = '';
    routeMessage.classList.remove('message--error');

    const result = window.findShortestPath(window.campusLocations, window.campusEdges, startId, endId);

    if (result.path.length === 0) {
      routeMessage.textContent = 'No route exists between the selected points.';
      routeMessage.classList.add('message--error');
      return;
    }

    drawRoute(result.path);
    showRouteSummary(result);
  });
}

function setupFullMapButton() {
  const button = document.getElementById('openMapButton');
  const panel = document.querySelector('.iframe-panel');
  const iframe = document.getElementById('fullMapIframe');
  if (!button || !panel || !iframe) return;

  button.addEventListener('click', () => {
    const src = iframe.dataset.src;
    if (src) {
      iframe.src = src;
    }
    panel.classList.add('visible');
    button.style.display = 'none';
  });
}

function drawRoute(path) {
  const coordinates = path.map(id => {
    const location = window.getLocationById(id);
    return { lat: location.lat, lng: location.lng };
  });

  if (routeLine) {
    routeLine.setMap(null);
  }

  routeLine = new google.maps.Polyline({
    path: coordinates,
    strokeColor: '#ff6f00',
    strokeOpacity: 0.9,
    strokeWeight: 6,
    map
  });

  map.fitBounds(coordinates.reduce((bounds, point) => bounds.extend(point), new google.maps.LatLngBounds()));
}

function showRouteSummary(result) {
  const routeInfo = document.getElementById('routeInfo');
  const path = result.path.map(id => window.getLocationById(id).name);

  routeInfo.innerHTML = `
    <p><strong>Distance:</strong> ${result.distance.toFixed(0)} meters</p>
    <ol>${path.map(name => `<li>${name}</li>`).join('')}</ol>
  `;
}

function updateOnlineStatus() {
  const statusEl = document.getElementById('onlineStatus');
  function setStatus() {
    const online = navigator.onLine;
    statusEl.textContent = online ? 'Online' : 'Offline';
    statusEl.className = online ? 'status status--online' : 'status status--offline';
  }

  window.addEventListener('online', setStatus);
  window.addEventListener('offline', setStatus);
  setStatus();
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(error => {
      console.warn('Service worker registration failed:', error);
    });
  }
}
