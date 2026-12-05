// ===== Configuración (edítala aquí) =====
const ENVIO_GRATIS_DESDE = 1299;
const COSTO_ENVIO = 149; // tarifa fija de demo; se cambia cuando se defina la paquetería
const TALLAS = [22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26];

// Productos de ejemplo. Imágenes: sube los archivos a /img y ajusta "img".
const PRODUCTOS = [
  { id: 'p1', nombre: 'Modelo 1', tipo: 'Slingback en gamuza', precio: 1499, img: 'img/producto-1.jpg', tag: 'Más vendido' },
  { id: 'p2', nombre: 'Modelo 2', tipo: 'Stiletto en charol', precio: 1599, img: 'img/producto-2.jpg' },
  { id: 'p3', nombre: 'Modelo 3', tipo: 'Sandalia de tacón bloque', precio: 1399, img: 'img/producto-3.jpg' },
  { id: 'p4', nombre: 'Modelo 4', tipo: 'Flat clásico', precio: 1199, img: 'img/producto-4.jpg' }
];

// ===== Utilidades =====
const $ = (s) => document.querySelector(s);
const mxn = (n) => '$' + n.toLocaleString('es-MX');
let cart = [];
try { cart = JSON.parse(localStorage.getItem('cart') || '[]'); } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) {} };

// ===== Catálogo =====
$('#grid').innerHTML = PRODUCTOS.map(p => `
  <article class="card">
    <figure class="ph">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<span>${p.nombre}</span>
      <img src="${p.img}" alt="${p.nombre}, ${p.tipo}" onerror="this.remove()"></figure>
    <h3>${p.nombre}</h3>
    <p class="desc">${p.tipo}</p>
    <p class="price">${mxn(p.precio)}</p>
    <div class="buy">
      <select aria-label="Talla" id="t-${p.id}">${TALLAS.map(t => `<option>${t}</option>`).join('')}</select>
      <button class="btn" data-add="${p.id}">Agregar</button>
    </div>
  </article>`).join('');

document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add, talla = $('#t-' + id).value;
    const found = cart.find(i => i.id === id && i.talla === talla);
    found ? found.qty++ : cart.push({ id, talla, qty: 1 });
    render(); toggle(true);
  }
  const act = e.target.closest('[data-act]');
  if (act) {
    const i = cart[+act.dataset.i];
    if (act.dataset.act === 'plus') i.qty++;
    if (act.dataset.act === 'minus') i.qty--;
    if (act.dataset.act === 'del' || i.qty < 1) cart.splice(+act.dataset.i, 1);
    render();
  }
});

// ===== Carrito =====
function render() {
  save();
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const sub = cart.reduce((a, i) => a + i.qty * PRODUCTOS.find(p => p.id === i.id).precio, 0);
  $('#cartCount').textContent = count;
  $('#subtotal').textContent = mxn(sub);
  $('#items').innerHTML = cart.length ? cart.map((i, n) => {
    const p = PRODUCTOS.find(x => x.id === i.id);
    return `<div class="line"><div><strong>${p.nombre}</strong><br><small>${p.tipo} · Talla ${i.talla}</small>
      <div class="qty"><button data-act="minus" data-i="${n}" aria-label="Quitar uno">−</button>${i.qty}<button data-act="plus" data-i="${n}" aria-label="Agregar uno">+</button></div></div>
      <div style="text-align:right">${mxn(p.precio * i.qty)}<br><button class="link" data-act="del" data-i="${n}">Quitar</button></div></div>`;
  }).join('') : '<p class="empty">Tu carrito está vacío. Elige tu talla y agrega tu primer par.</p>';
  $('#shipNote').textContent = !cart.length ? '' : sub >= ENVIO_GRATIS_DESDE
    ? 'Tu envío es gratis.'
    : `Envío ${mxn(COSTO_ENVIO)}. Te faltan ${mxn(ENVIO_GRATIS_DESDE - sub)} para envío gratis.`;
  $('#checkout').disabled = !cart.length;
}
function toggle(open) { document.body.classList.toggle('open', open); }
$('#openCart').onclick = () => toggle(true);
$('#closeCart').onclick = $('#overlay').onclick = () => toggle(false);
document.addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

// ===== Pago =====
// Aquí se conecta Mercado Pago: el front manda el carrito a un backend
// (p. ej. un Cloudflare Worker) que crea la preferencia y devuelve la URL de pago.
$('#checkout').onclick = () => {
  alert('Demo: aquí se abre el pago con Mercado Pago.');
  // const r = await fetch('/api/crear-pago', { method:'POST', body: JSON.stringify(cart) });
  // location.href = (await r.json()).init_point;
};
render();
