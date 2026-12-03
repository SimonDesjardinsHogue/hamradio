// ========================================
// HamRadio Québec — JavaScript principal
// ========================================

// Menu mobile — toggle
document.addEventListener('DOMContentLoaded', function() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navMenu  = document.querySelector('nav.nav-principale ul');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', function() {
      navMenu.classList.toggle('ouvert');
      const label = navMenu.classList.contains('ouvert') ? '✕ Fermer' : '☰ Menu';
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.textContent = label;
    });
  }

  // Souligner la page active dans la nav
  const chemin = window.location.pathname;
  const liensNav = document.querySelectorAll('nav.nav-principale ul li a');
  liensNav.forEach(function(lien) {
    if (chemin === lien.getAttribute('href') ||
        (chemin !== '/' && chemin.startsWith(lien.getAttribute('href')) && lien.getAttribute('href') !== '/')) {
      lien.classList.add('actif');
    }
  });
});

// Année courante dans le footer
document.addEventListener('DOMContentLoaded', function() {
  const spanAnnee = document.getElementById('annee-courante');
  if (spanAnnee) {
    spanAnnee.textContent = new Date().getFullYear();
  }
});