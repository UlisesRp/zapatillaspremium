const PRICE = 2890;
const COLORS = [
  {n:'Nude', up:'#d2b19b', he:'#a9806a'},
  {n:'Negro', up:'#2a2a2a', he:'#111111'},
  {n:'Rojo', up:'#a3202b', he:'#6e141c'}
];
const SIZES = [22,23,24,25,26,27];
let color = 0, size = null, cart = [];

const $ = id => document.getElementById(id);
const money = n => '$' + n.toLocaleString('es-MX');

function paint(){
  $('upper').setAttribute('fill', COLORS[color].up);
  $('heel').setAttribute('fill', COLORS[color].he);
  $('colorName').textContent = COLORS[color].n;
  document.querySelectorAll('.sw').forEach((b,i)=>b.setAttribute('aria-pressed', i===color));
  document.querySelectorAll('.sz').forEach(b=>b.setAttribute('aria-pressed', Number(b.dataset.s)===size));
}
COLORS.forEach((c,i)=>{
  const b = document.createElement('button');
  b.className='sw'; b.style.background=c.up; b.setAttribute('aria-label','Color '+c.n);
  b.onclick=()=>{color=i;paint()};
  $('swatches').appendChild(b);
});
SIZES.forEach(s=>{
  const b = document.createElement('button');
  b.className='sz'; b.dataset.s=s; b.textContent=s;
  b.onclick=()=>{size=s;$('msg').textContent='';paint()};
  $('sizes').appendChild(b);
});

function render(){
  $('count').textContent = cart.length;
  const box = $('items');
  if(!cart.length){ box.innerHTML='<p class="empty">Tu carrito está vacío. Elige una talla y agrega el modelo.</p>'; }
  else{
    box.innerHTML = '';
    cart.forEach((it,i)=>{
      const d = document.createElement('div'); d.className='item';
      d.innerHTML = '<div class="thumb"><i style="background:'+COLORS[it.c].up+'"></i></div><div><b>Modelo 01</b><small>'+COLORS[it.c].n+' · Talla '+it.s+'</small><br><small>'+money(PRICE)+'</small></div><button class="rm">Quitar</button>';
      d.querySelector('.rm').onclick=()=>{cart.splice(i,1);render()};
      box.appendChild(d);
    });
  }
  $('total').textContent = money(cart.length*PRICE);
  $('pay').disabled = !cart.length;
}
function open(v){ $('drawer').classList.toggle('on',v); $('veil').classList.toggle('on',v); }

$('add').onclick=()=>{
  if(size===null){ $('msg').textContent='Elige una talla para continuar.'; return; }
  cart.push({c:color,s:size}); render(); open(true);
};
$('openCart').onclick=()=>open(true);
$('closeCart').onclick=()=>open(false);
$('veil').onclick=()=>open(false);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') open(false); });
$('pay').onclick=()=>{ $('note').textContent='Demo: aquí se conecta Shopify con Mercado Pago o Stripe.'; };

paint(); render();
