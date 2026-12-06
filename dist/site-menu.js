const menu = document.querySelector('#site-menu');
const trigger = document.querySelector('#site-menu-open');
const closeButton = menu.querySelector('.site-menu-close');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let closing = false;

trigger.addEventListener('click', () => {
  menu.showModal();
  trigger.setAttribute('aria-expanded', 'true');
});

async function closeMenu() {
  if (closing || !menu.open) return;

  closing = true;
  if (!reducedMotion.matches) {
    const animation = menu.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }],
      { duration: 220, easing: 'ease-in', fill: 'forwards' },
    );
    await animation.finished.catch(() => {});
    menu.close();
    animation.cancel();
  } else {
    menu.close();
  }
  closing = false;
}

closeButton.addEventListener('click', closeMenu);
menu.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeMenu();
});
menu.addEventListener('close', () => {
  trigger.setAttribute('aria-expanded', 'false');
});
menu.addEventListener('click', async (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  event.preventDefault();
  await closeMenu();
  const target = document.getElementById(link.hash.slice(1));
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  window.location.hash = link.hash;
  target.scrollIntoView();
});
