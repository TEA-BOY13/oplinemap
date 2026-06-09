const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

const validCredentials = {
  jamb: '1234567890',
  id: 'FUGASHUA001',
  jamb: 'hayatu',
  id: 'u/cs/19/001'
};

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(error => {
      console.warn('Service worker registration failed:', error);
    });
  }
}

loginForm.addEventListener('submit', event => {
  event.preventDefault();

  const jambNumber = document.getElementById('jambNumber').value.trim();
  const schoolId = document.getElementById('schoolId').value.trim();

  if (jambNumber === validCredentials.jamb && schoolId === validCredentials.id) {
    loginMessage.textContent = 'Login successful. Redirecting...';
    loginMessage.classList.remove('message--error');
    loginMessage.classList.add('message--success');
    window.location.href = 'dashboard.html';
  } else {
    loginMessage.textContent = 'Invalid JAMB number or School ID. Please try again.';
    loginMessage.classList.remove('message--success');
    loginMessage.classList.add('message--error');
  }
});

registerServiceWorker();
