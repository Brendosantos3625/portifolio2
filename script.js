document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-navigation');

  if (!toggleBtn || !nav) return;

  const toggleMenu = () => {
    const isOpen = nav.classList.toggle('active');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  };

  toggleBtn.addEventListener('click', toggleMenu);

  // Fecha o menu ao clicar em um link (mobile)
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768 && nav.classList.contains('active')) {
        nav.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
});
