const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const nav = document.querySelector('.nav');
const brand = document.querySelector('.brand');

// Theme toggle: dark mode is the default, matching the reference design.
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  const light = document.body.classList.contains('light-theme');
  themeIcon.textContent = light ? '☀' : '☾';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', light ? '#f7f7f8' : '#0c0c0e');
});

// Mobile navigation opens when the brand is tapped twice? Keep navigation accessible via a compact menu button.
const menuButton = document.createElement('button');
menuButton.className = 'menu-toggle';
menuButton.type = 'button';
menuButton.setAttribute('aria-label', 'Open navigation');
menuButton.setAttribute('aria-expanded', 'false');
menuButton.innerHTML = '<span></span><span></span>';
if (window.matchMedia('(max-width: 760px)').matches) {
  brand.after(menuButton);
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the section currently in view.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach(section => sectionObserver.observe(section));
