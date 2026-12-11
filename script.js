const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  siteNav.classList.toggle('is-open', !open);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const ring = document.querySelector('.cursor-ring');
  const core = document.querySelector('.cursor-core');
  document.body.classList.add('has-pointer');
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let ringX = x;
  let ringY = y;
  window.addEventListener('pointermove', (event) => {
    x = event.clientX;
    y = event.clientY;
    core.style.left = `${x}px`;
    core.style.top = `${y}px`;
  });
  const follow = () => {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(follow);
  };
  follow();
  document.querySelectorAll('a, button, .skill-tile').forEach((item) => {
    item.addEventListener('pointerenter', () => document.body.classList.add('cursor-active'));
    item.addEventListener('pointerleave', () => document.body.classList.remove('cursor-active'));
  });
}
