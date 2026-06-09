window.populateLocationSelectors = function(locations) {
  const startSelect = document.getElementById('startSelect');
  const endSelect = document.getElementById('endSelect');
  const searchInput = document.getElementById('searchInput');

  const optionsHtml = locations
    .map(location => `<option value="${location.id}">${location.name}</option>`)
    .join('');

  startSelect.innerHTML = optionsHtml;
  endSelect.innerHTML = optionsHtml;

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filtered = locations.filter(location => {
      return location.name.toLowerCase().includes(searchTerm) || location.id.toLowerCase().includes(searchTerm);
    });
    updateSearchResults(filtered);
  });
};

function updateSearchResults(results) {
  const routeMessage = document.getElementById('routeMessage');
  const startSelect = document.getElementById('startSelect');
  const endSelect = document.getElementById('endSelect');

  if (!results.length) {
    routeMessage.textContent = 'No matching campus locations found.';
    routeMessage.classList.add('message--error');
    return;
  }

  routeMessage.textContent = '';
  routeMessage.classList.remove('message--error');

  const optionsHtml = results
    .map(location => `<option value="${location.id}">${location.name}</option>`)
    .join('');

  startSelect.innerHTML = optionsHtml;
  endSelect.innerHTML = optionsHtml;
}

window.getLocationById = function(id) {
  return window.campusLocations.find(location => location.id === id);
};
