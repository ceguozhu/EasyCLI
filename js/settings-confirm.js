// Custom confirmation dialog helpers and events

// Elements
const confirmModal = document.getElementById('confirm-modal');
const confirmTitle = document.getElementById('confirm-title');
const confirmMessage = document.getElementById('confirm-message');
const confirmClose = document.getElementById('confirm-close');
const confirmCancel = document.getElementById('confirm-cancel');
const confirmDelete = document.getElementById('confirm-delete');

// State
let confirmCallback = null;
const translateConfirmText = (message) => window.EasyCLII18n?.translate ? window.EasyCLII18n.translate(message) : message;

function showConfirmDialog(title, message, callback) {
    confirmTitle.textContent = translateConfirmText(title);
    confirmMessage.textContent = translateConfirmText(message);
    confirmCallback = callback;
    confirmModal.classList.add('show');
}

function hideConfirmDialog() {
    confirmModal.classList.remove('show');
    confirmCallback = null;
}

function handleConfirmDelete() {
    if (confirmCallback) {
        confirmCallback();
    }
    hideConfirmDialog();
}

// Events
confirmClose.addEventListener('click', hideConfirmDialog);
confirmCancel.addEventListener('click', hideConfirmDialog);
confirmDelete.addEventListener('click', handleConfirmDelete);
confirmModal.addEventListener('click', (e) => { if (e.target === confirmModal) hideConfirmDialog(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && confirmModal.classList.contains('show')) hideConfirmDialog(); });

