// Interactions portfolio

const cards = document.querySelectorAll('.card');
const searchInput = document.querySelector('.header-search');
const contactLink = document.querySelector('#contact-link');
const infoLink = document.querySelector('#info-link');

// pop-up projet sécurisé
cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    const label = card.querySelector('h3')?.textContent || `Projet ${index + 1}`;
    alert(`✅ ${label} est sécurisé.  projet protégé !`);
  });
});

// Recherche et filtrage des projets
if (searchInput) {
  const projectsContainer = document.querySelector('.projects-grid');

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    cards.forEach((card) => {
      const title = card.querySelector('h3')?.textContent.toLowerCase() ?? '';
      const description = card.querySelector('p')?.textContent.toLowerCase() ?? '';
      const display = !query || title.includes(query) || description.includes(query);
      card.style.display = display ? 'block' : 'none';
    });

    // si aucun projet trouvé
    if (projectsContainer) {
      let anyVisible = Array.from(cards).some((c) => c.style.display !== 'none');
      let msg = projectsContainer.querySelector('.search-empty');
      if (!anyVisible) {
        if (!msg) {
          msg = document.createElement('p');
          msg.className = 'search-empty';
          msg.textContent = 'Aucun projet trouvé.';
          msg.style.margin = '0';
          msg.style.color = '#333';
          projectsContainer.appendChild(msg);
        }
      } else if (msg) {
        msg.remove();
      }
    }
  });
}

// Reculer au placement normal par clear
searchInput?.addEventListener('search', (e) => {
  if (e.target.value.trim() === '') {
    cards.forEach((card) => (card.style.display = 'block'));
    const empty = document.querySelector('.search-empty');
    empty?.remove();
  }
});

// Pop-ups info / contact
contactLink?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('☎ Contact : 06 12 34 56 78\nNous vous répondons rapidement.');
});

infoLink?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('ℹ️ Information : Mon portfolio développeur - 5 ans d’expérience\nN’hésitez pas à demander plus de détails.');
});

