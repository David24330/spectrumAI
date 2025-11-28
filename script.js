const homePage = document.querySelector('.home-container');
const chatPage = document.querySelector('.chat-page');
const historyItems = document.querySelectorAll('.history-item');

const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.sidebar-overlay');
const historyBtn = document.querySelector('.history-btn');
const newConvoBtn = document.querySelector('.new-convo-btn-sidebar');
const queryInput = document.querySelector('.query-input');

// Ouvrir sidebar
historyBtn.addEventListener('click', () => {
  sidebar.classList.add('active');
  overlay.classList.add('active');
});

// Fermer sidebar en cliquant dehors
overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});

// Ouvrir une conversation
historyItems.forEach(item => {
  item.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');

    homePage.classList.add('hidden');
    chatPage.classList.remove('hidden');
  });
});

// Nouvelle conversation → revenir à l'accueil
newConvoBtn.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');

  chatPage.classList.add('hidden');
  homePage.classList.remove('hidden');
});
function updatePlaceholder() {
  if (window.innerWidth <= 768) {
    queryInput.placeholder = "Une question ?";
  } else {
    queryInput.placeholder = "Que souhaitez-vous savoir ?";
  }
}

// Au chargement
updatePlaceholder();

// Au redimensionnement
window.addEventListener('resize', updatePlaceholder);