/* Menú móvil + banner cookies + utilidades */
(function () {
  // Menú móvil
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-active');
      toggle.setAttribute('aria-expanded', isOpen);
    });
    document.querySelectorAll('.nav__item').forEach(item => {
      const link = item.querySelector('.nav__link');
      if (link && item.querySelector('.submenu')) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 980) {
            e.preventDefault();
            item.classList.toggle('is-open');
          }
        });
      }
    });
  }

  // Banner de cookies (aceptar / rechazar)
  const CONSENT_KEY = 'cookie_consent';
  if (!localStorage.getItem(CONSENT_KEY)) {
    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Aviso de cookies');
    banner.innerHTML = `
      <div class="cookie-banner__inner">
        <p>Usamos cookies propias para el funcionamiento de la web. Puedes <strong>aceptarlas</strong> o <strong>rechazarlas</strong>. Más info en la <a href="cookies.html">política de cookies</a>.</p>
        <div class="cookie-banner__actions">
          <button type="button" class="btn btn--primary" id="cookie-accept">Aceptar</button>
          <button type="button" class="btn btn--ghost" id="cookie-reject">Rechazar</button>
        </div>
      </div>`;
    document.body.appendChild(banner);
    document.getElementById('cookie-accept').onclick = () => {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      banner.remove();
    };
    document.getElementById('cookie-reject').onclick = () => {
      localStorage.setItem(CONSENT_KEY, 'rejected');
      banner.remove();
    };
  }
})();