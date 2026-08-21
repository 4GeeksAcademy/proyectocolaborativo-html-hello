async function loadReusableBlocks() {
  const mounts = [
    { id: 'site-header', path: 'components/navbar.html' },
    { id: 'site-footer', path: 'components/footer.html' }
  ];

  for (const mount of mounts) {
    const target = document.getElementById(mount.id);
    if (!target) continue;

    try {
      const response = await fetch(mount.path);
      target.innerHTML = await response.text();
    } catch (error) {
      target.innerHTML = '<p>No se pudo cargar la interfaz comun.</p>';
    }
  }

  const toggle = document.querySelector('.top-nav__toggle');
  const menu = document.getElementById('main-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('is-open');
  });
}

loadReusableBlocks();
