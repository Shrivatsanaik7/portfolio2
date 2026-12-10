
const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const nav = document.querySelector('.nav');
const menuButton = document.querySelector('.menu-toggle');

// DARK / LIGHT THEME
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');

  const light = document.body.classList.contains('light-theme');

  themeIcon.textContent = light ? '☀' : '☾';

  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute(
      'content',
      light ? '#f7f7f8' : '#0c0c0e'
    );
});

// RESPONSIVE MOBILE NAVIGATION
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuButton.setAttribute(
    'aria-expanded',
    String(isOpen)
  );

  menuButton.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

// CLOSE MENU AFTER CLICKING A NAVIGATION LINK
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');

    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// CLOSE MOBILE MENU WHEN RESIZING TO DESKTOP
const desktopQuery = window.matchMedia('(min-width: 761px)');

desktopQuery.addEventListener('change', event => {
  if (event.matches) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// HIGHLIGHT THE SECTION CURRENTLY IN VIEW
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        const isActive =
          link.getAttribute('href') === `#${entry.target.id}`;

        link.classList.toggle('active', isActive);
      });
    }
  });
}, {
  rootMargin: '-30% 0px -60% 0px'
});

sections.forEach(section => {
  sectionObserver.observe(section);
});
