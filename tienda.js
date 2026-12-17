(function () {
  const KEY = 'carrito_inmobiliaria';
  let cart = JSON.parse(localStorage.getItem(KEY) || '[]');

  const $items = document.getElementById('cart-items');
  const $total = document.getElementById('cart-total');
  const $count = document.getElementById('cart-count');
  const $form = document.getElementById('checkout-form');
  const $ok = document.getElementById('pedido-ok');

  function save() {
    localStorage.setItem(KEY, JSON.stringify(cart));
    render();
  }

  function render() {
    if ($count) $count.textContent = cart.reduce((n, i) => n + i.qty, 0);
    if (!$items) return;
    if (!cart.length) {
      $items.innerHTML = '<p class="text-muted">El carrito está vacío.</p>';
      if ($total) $total.textContent = '0 €';
      if ($form) $form.style.display = 'none';
      return;
    }
    let html = '<ul class="cart-list">';
    let sum = 0;
    cart.forEach((item, idx) => {
      const line = item.precio * item.qty;
      sum += line;
      html += `<li>
        <span>${item.nombre} × ${item.qty}</span>
        <span>${line} €
          <button type="button" class="cart-remove" data-idx="${idx}" aria-label="Quitar">×</button>
        </span>
      </li>`;
    });
    html += '</ul>';
    $items.innerHTML = html;
    if ($total) $total.textContent = sum + ' €';
    if ($form) $form.style.display = 'block';
    $items.querySelectorAll('.cart-remove').forEach(btn => {
      btn.onclick = () => {
        cart.splice(+btn.dataset.idx, 1);
        save();
      };
    });
  }

  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-id]');
      const id = card.dataset.id;
      const nombre = card.dataset.nombre;
      const precio = +card.dataset.precio;
      const found = cart.find(i => i.id === id);
      if (found) found.qty += 1;
      else cart.push({ id, nombre, precio, qty: 1 });
      save();
      btn.textContent = 'Añadido ✓';
      setTimeout(() => { btn.textContent = 'Añadir al carrito'; }, 1200);
    });
  });

  if ($form) {
    $form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Antispam honeypot
      if (document.getElementById('c-web').value.trim() !== '') return;
      if (!document.getElementById('c-privacidad').checked) {
        alert('Debes aceptar la privacidad y las condiciones de venta.');
        return;
      }
      const nombre = document.getElementById('c-nombre').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const tarjeta = document.getElementById('c-tarjeta').value.trim();
      if (!nombre || !email || !tarjeta) {
        alert('Completa todos los campos obligatorios.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Email no válido.');
        return;
      }
      const id = 'PED-' + Date.now().toString().slice(-8);
      document.getElementById('pedido-id').textContent = id;
      $form.hidden = true;
      $ok.hidden = false;
      cart = [];
      save();
      $form.reset();
    });
  }

  const nuevo = document.getElementById('nuevo-pedido');
  if (nuevo) {
    nuevo.onclick = () => {
      $ok.hidden = true;
      $form.hidden = false;
      $form.style.display = cart.length ? 'block' : 'none';
    };
  }

  render();
})();