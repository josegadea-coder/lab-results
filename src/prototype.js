// This script controls the three-screen prototype experience on a single page.
const screens = document.querySelectorAll('.screen');
const uploadButton = document.getElementById('upload-button');
const continueButton = document.getElementById('continue-button');
const backButton = document.getElementById('back-button');
const dropZone = document.querySelector('.drop-zone');

// Show the requested screen with a simple fade transition.
function showScreen(screenName) {
  screens.forEach((screen) => {
    const isActive = screen.dataset.screen === screenName;
    screen.classList.toggle('active', isActive);
  });
}

// Move from the upload screen to the explanation screen.
uploadButton?.addEventListener('click', () => {
  showScreen('results');
});

// Move from the explanation screen to the next-steps screen.
continueButton?.addEventListener('click', () => {
  showScreen('next-steps');
});

// Return to the opening screen from the final view.
backButton?.addEventListener('click', () => {
  showScreen('upload');
});

// Add a small visual effect for the drag-and-drop area.
dropZone?.addEventListener('dragover', (event) => {
  event.preventDefault();
  dropZone.classList.add('drag-over');
});

dropZone?.addEventListener('dragleave', () => {
  dropZone.classList.remove('drag-over');
});

dropZone?.addEventListener('drop', (event) => {
  event.preventDefault();
  dropZone.classList.remove('drag-over');
  showScreen('results');
});

// Make the landing screen visible by default when the page loads.
showScreen('upload');
