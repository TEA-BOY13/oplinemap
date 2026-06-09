// Extracted from provided Google Maps URL: Federal University Gashua
// Center coordinate: 12.8757765, 11.0119858
const CENTER_LAT = 12.8757765;
const CENTER_LNG = 11.0119858;

window.campusLocations = [
  { id: 'mainGate', name: 'Federal University Gashua (Main Gate)', type: 'gate', lat: CENTER_LAT, lng: CENTER_LNG },
  { id: 'adminBlock', name: 'Administration Block', type: 'building', lat: CENTER_LAT + 0.00030, lng: CENTER_LNG - 0.00040 },
  { id: 'library', name: 'University Library', type: 'building', lat: CENTER_LAT + 0.00060, lng: CENTER_LNG + 0.00020 },
  { id: 'lectureHallA', name: 'Lecture Hall A', type: 'building', lat: CENTER_LAT + 0.00040, lng: CENTER_LNG - 0.00050 },
  { id: 'hostel1', name: 'Hostel 1', type: 'accommodation', lat: CENTER_LAT - 0.00050, lng: CENTER_LNG + 0.00060 },
  { id: 'hostel2', name: 'Hostel 2', type: 'accommodation', lat: CENTER_LAT - 0.00020, lng: CENTER_LNG + 0.00080 },
  { id: 'cafeteria', name: 'Campus Cafeteria', type: 'facility', lat: CENTER_LAT + 0.00020, lng: CENTER_LNG + 0.00040 },
  { id: 'clinic', name: 'Health Clinic', type: 'facility', lat: CENTER_LAT + 0.00050, lng: CENTER_LNG + 0.00010 }
];

// Simple undirected edges with approximate distances (meters)
window.campusEdges = [
  { from: 'mainGate', to: 'adminBlock', distance:  seventyOr( Math.round(distanceMeters(CENTER_LAT, CENTER_LNG, CENTER_LAT + 0.00030, CENTER_LNG - 0.00040)) ) },
  { from: 'mainGate', to: 'library', distance: Math.round(distanceMeters(CENTER_LAT, CENTER_LNG, CENTER_LAT + 0.00060, CENTER_LNG + 0.00020)) },
  { from: 'adminBlock', to: 'lectureHallA', distance: Math.round(distanceMeters(CENTER_LAT + 0.00030, CENTER_LNG - 0.00040, CENTER_LAT + 0.00040, CENTER_LNG - 0.00050)) },
  { from: 'adminBlock', to: 'library', distance: Math.round(distanceMeters(CENTER_LAT + 0.00030, CENTER_LNG - 0.00040, CENTER_LAT + 0.00060, CENTER_LNG + 0.00020)) },
  { from: 'lectureHallA', to: 'cafeteria', distance: Math.round(distanceMeters(CENTER_LAT + 0.00040, CENTER_LNG - 0.00050, CENTER_LAT + 0.00020, CENTER_LNG + 0.00040)) },
  { from: 'library', to: 'cafeteria', distance: Math.round(distanceMeters(CENTER_LAT + 0.00060, CENTER_LNG + 0.00020, CENTER_LAT + 0.00020, CENTER_LNG + 0.00040)) },
  { from: 'cafeteria', to: 'hostel1', distance: Math.round(distanceMeters(CENTER_LAT + 0.00020, CENTER_LNG + 0.00040, CENTER_LAT - 0.00050, CENTER_LNG + 0.00060)) },
  { from: 'cafeteria', to: 'hostel2', distance: Math.round(distanceMeters(CENTER_LAT + 0.00020, CENTER_LNG + 0.00040, CENTER_LAT - 0.00020, CENTER_LNG + 0.00080)) },
  { from: 'hostel1', to: 'mainGate', distance: Math.round(distanceMeters(CENTER_LAT - 0.00050, CENTER_LNG + 0.00060, CENTER_LAT, CENTER_LNG)) },
  { from: 'hostel2', to: 'mainGate', distance: Math.round(distanceMeters(CENTER_LAT - 0.00020, CENTER_LNG + 0.00080, CENTER_LAT, CENTER_LNG)) },
  { from: 'clinic', to: 'lectureHallA', distance: Math.round(distanceMeters(CENTER_LAT + 0.00050, CENTER_LNG + 0.00010, CENTER_LAT + 0.00040, CENTER_LNG - 0.00050)) },
  { from: 'clinic', to: 'library', distance: Math.round(distanceMeters(CENTER_LAT + 0.00050, CENTER_LNG + 0.00010, CENTER_LAT + 0.00060, CENTER_LNG + 0.00020)) }
];

// Helper: Haversine formula to estimate meters between lat/lng pairs
function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in meters
  const toRad = v => v * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Fallback in case a literal sneaked in; keeps linter happy if called before functions are defined
function seventyOr(x) { return x || 70; }
