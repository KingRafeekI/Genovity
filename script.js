const menuButton = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.nav');
const mobileQuery = window.matchMedia('(max-width: 760px)');

if (menuButton && primaryNav) {
  const closeMenu = ({ returnFocus = false } = {}) => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    primaryNav.inert = mobileQuery.matches;
    if (returnFocus) menuButton.focus();
  };

  const openMenu = () => {
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    primaryNav.classList.add('open');
    document.body.classList.add('menu-open');
    primaryNav.inert = false;
    const firstLink = primaryNav.querySelector('a');
    if (firstLink) firstLink.focus();
  };

  primaryNav.inert = mobileQuery.matches;

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) closeMenu({ returnFocus: true });
    else openMenu();
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (
      mobileQuery.matches &&
      menuButton.getAttribute('aria-expanded') === 'true' &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  const syncNavigation = () => {
    if (mobileQuery.matches) {
      primaryNav.inert = menuButton.getAttribute('aria-expanded') !== 'true';
    } else {
      closeMenu();
      primaryNav.inert = false;
    }
  };

  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncNavigation);
  else mobileQuery.addListener(syncNavigation);
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
