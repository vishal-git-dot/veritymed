/* ==========================================================================
   VERITYMED — Shared application logic (frontend-only prototype)
   No backend / no persistence: cart & wishlist are in-memory per page load.
   ========================================================================== */

/* ---------- Icon library (inline SVG, feather-style line icons) ---------- */
const ICONS = {
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  search:'<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.9h7.6a2 2 0 0 0 2-1.6L21 8H6"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M15.5 6a3 3 0 0 1 0 6"/><path d="M16 14a6 6 0 0 1 5 6"/>',
  'chevron-down':'<polyline points="6 9 12 15 18 9"/>',
  'chevron-right':'<polyline points="9 6 15 12 9 18"/>',
  'chevron-left':'<polyline points="15 6 9 12 15 18"/>',
  'chevron-up':'<polyline points="6 15 12 9 18 15"/>',
  check:'<polyline points="5 13 10 18 19 7"/>',
  'check-circle':'<circle cx="12" cy="12" r="9"/><polyline points="8 12.5 11 15.5 16 9"/>',
  'alert-circle':'<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16.3" x2="12" y2="16.31"/>',
  'alert-triangle':'<path d="M12 4 2 20h20L12 4Z"/><line x1="12" y1="10" x2="12" y2="15"/><line x1="12" y1="18" x2="12" y2="18.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="7.5" x2="12" y2="7.51"/>',
  'x-circle':'<circle cx="12" cy="12" r="9"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/>',
  'upload-cloud':'<path d="M7 18a4.5 4.5 0 0 1-1-8.9 5.5 5.5 0 0 1 10.8-1.6A4.5 4.5 0 0 1 17 18"/><polyline points="9 13 12 10 15 13"/><line x1="12" y1="10" x2="12" y2="19"/>',
  'file-text':'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-5 4 4 3-3 4 4"/>',
  trash:'<polyline points="4 7 20 7"/><path d="M6 7v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
  edit:'<path d="M4 20h4l10.5-10.5a2 2 0 0 0-4-4L4 16z"/><line x1="13" y1="6" x2="17.5" y2="10.5"/>',
  eye:'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off':'<path d="M3 3l18 18"/><path d="M10.6 5.6A10.7 10.7 0 0 1 12 5.5c6.5 0 10 6.5 10 6.5a13.5 13.5 0 0 1-3.1 3.9M6.6 6.7C4 8.3 2 12 2 12s3.5 6.5 10 6.5a10.8 10.8 0 0 0 4-.8"/><path d="M9.5 9.8a3 3 0 0 0 4.2 4.2"/>',
  download:'<path d="M12 3v13"/><polyline points="7 11 12 16 17 11"/><path d="M5 19h14"/>',
  sliders:'<line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="16" cy="12" r="2"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="8" cy="18" r="2"/>',
  star:'<polygon points="12 2.5 15 9 22 9.8 16.8 14.6 18.2 21.5 12 18 5.8 21.5 7.2 14.6 2 9.8 9 9"/>',
  'star-filled':'<polygon points="12 2.5 15 9 22 9.8 16.8 14.6 18.2 21.5 12 18 5.8 21.5 7.2 14.6 2 9.8 9 9" fill="currentColor" stroke="none"/>',
  heart:'<path d="M12 20.5S3.5 14.8 3.5 8.9A4.9 4.9 0 0 1 12 5.8a4.9 4.9 0 0 1 8.5 3.1c0 5.9-8.5 11.6-8.5 11.6Z"/>',
  'heart-filled':'<path d="M12 20.5S3.5 14.8 3.5 8.9A4.9 4.9 0 0 1 12 5.8a4.9 4.9 0 0 1 8.5 3.1c0 5.9-8.5 11.6-8.5 11.6Z" fill="currentColor" stroke="none"/>',
  'arrow-right':'<line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/>',
  'arrow-left':'<line x1="20" y1="12" x2="4" y2="12"/><polyline points="10 6 4 12 10 18"/>',
  'arrow-up-right':'<line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/>',
  truck:'<rect x="1" y="7" width="14" height="10" rx="1"/><path d="M15 10h4l3 3.5V17h-7"/><circle cx="6" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/>',
  package:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><polyline points="3 8 12 13 21 8"/><line x1="12" y1="13" x2="12" y2="21.5"/>',
  'map-pin':'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/>',
  'credit-card':'<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><polyline points="2 6 12 13.5 22 6"/>',
  phone:'<path d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2C10.5 21 3 13.5 3 6a2 2 0 0 1 2-2Z"/>',
  building:'<rect x="4" y="3" width="16" height="18"/><line x1="8" y1="7" x2="8" y2="7.01"/><line x1="12" y1="7" x2="12" y2="7.01"/><line x1="16" y1="7" x2="16" y2="7.01"/><line x1="8" y1="11" x2="8" y2="11.01"/><line x1="12" y1="11" x2="12" y2="11.01"/><line x1="16" y1="11" x2="16" y2="11.01"/><rect x="10" y="15" width="4" height="6"/>',
  'id-badge':'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.4"/><line x1="8.5" y1="16" x2="15.5" y2="16"/><line x1="9" y1="7" x2="15" y2="7"/>',
  shield:'<path d="M12 3 4.5 6v6c0 5 3.3 8 7.5 9 4.2-1 7.5-4 7.5-9V6Z"/>',
  'shield-check':'<path d="M12 3 4.5 6v6c0 5 3.3 8 7.5 9 4.2-1 7.5-4 7.5-9V6Z"/><polyline points="9 12 11 14 15 10"/>',
  'log-out':'<path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4"/><polyline points="15 8 19 12 15 16"/><line x1="19" y1="12" x2="9" y2="12"/>',
  settings:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 13a1.7 1.7 0 0 0 .3 1.9l.06.07a2 2 0 1 1-2.8 2.8l-.07-.06a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.07.06a2 2 0 1 1-2.8-2.8l.06-.07a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.06-.07a2 2 0 1 1 2.8-2.8l.07.06a1.7 1.7 0 0 0 1.9.3H10a1.7 1.7 0 0 0 1-1.5V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.07-.06a2 2 0 1 1 2.8 2.8l-.06.07a1.7 1.7 0 0 0-.3 1.9V10a1.7 1.7 0 0 0 1.5 1H20a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1Z"/>',
  grid:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus:'<line x1="5" y1="12" x2="19" y2="12"/>',
  'more-vertical':'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  home:'<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/>',
  layers:'<polygon points="12 3 21 8 12 13 3 8"/><polyline points="3 13 12 18 21 13"/><polyline points="3 17.5 12 22.5 21 17.5"/>',
  'dollar-sign':'<line x1="12" y1="2.5" x2="12" y2="21.5"/><path d="M16.5 6.5a4 4 0 0 0-4-1.5h-1a3.2 3.2 0 0 0 0 6.4h1a3.2 3.2 0 0 1 0 6.4h-1a4 4 0 0 1-4-1.6"/>',
  'bar-chart':'<rect x="4" y="10" width="3.6" height="10"/><rect x="10.2" y="5" width="3.6" height="15"/><rect x="16.4" y="13" width="3.6" height="7"/>',
  'pie-chart':'<path d="M12 3a9 9 0 1 0 9 9h-9Z"/><path d="M12 3a9 9 0 0 1 9 9"/>',
  'trending-up':'<polyline points="3 17 9 11 13 15 21 6"/><polyline points="15 6 21 6 21 12"/>',
  'trending-down':'<polyline points="3 7 9 13 13 9 21 18"/><polyline points="15 18 21 18 21 12"/>',
  refresh:'<path d="M4 12a8 8 0 0 1 13.6-5.7L20 8.5"/><polyline points="20 3 20 8.5 14.5 8.5"/><path d="M20 12a8 8 0 0 1-13.6 5.7L4 15.5"/><polyline points="4 21 4 15.5 9.5 15.5"/>',
  printer:'<polyline points="6 9 6 3 18 3 18 9"/><rect x="4" y="9" width="16" height="8" rx="1"/><rect x="7" y="14" width="10" height="7"/>',
  'external-link':'<path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/><polyline points="14 3 21 3 21 10"/><line x1="10.5" y1="13.5" x2="21" y2="3"/>',
  'clipboard-check':'<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="8.5" y="2.3" width="7" height="3.6" rx="1"/><polyline points="8.5 13 11 15.5 15.5 10"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><polyline points="3 8 12 13 21 8"/><line x1="12" y1="13" x2="12" y2="21.5"/>',
  send:'<line x1="21" y1="3" x2="10" y2="14"/><polygon points="21 3 14 21 10 14 3 10 21 3"/>',
  dot:'<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>',
  copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21l5-2.5L17 21l-1.5-7"/>',
  zap:'<polygon points="13 2 3 14 11 14 9 22 21 9 13 9 13 2"/>',
  stethoscope:'<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M18 11v2a6 6 0 0 1-12 0v-2"/><circle cx="19" cy="9" r="2"/>',
  scalpel:'<path d="M4 20 14 10"/><path d="M14 10c2-2 5-3 6.5-1.5S19 13 17 15l-1-1"/>',
  bandage:'<rect x="2" y="9" width="20" height="6" rx="3"/><line x1="9" y1="9" x2="9" y2="15"/><line x1="15" y1="9" x2="15" y2="15"/>',
  syringe:'<line x1="1" y1="12.5" x2="3" y2="12.5"/><rect x="3" y="10" width="10" height="5" rx="1"/><line x1="6" y1="10" x2="6" y2="15"/><line x1="9" y1="10" x2="9" y2="15"/><line x1="13" y1="12.5" x2="22" y2="12.5"/><line x1="18" y1="9.5" x2="21" y2="12.5"/>',
  pill:'<path d="M7 15 15 7a4 4 0 1 1 6 6l-8 8a4 4 0 1 1-6-6Z"/><line x1="10.5" y1="11.5" x2="14" y2="15"/>',
  wheelchair:'<circle cx="9" cy="17" r="4"/><circle cx="18.5" cy="19" r="1.2"/><path d="M9 17V6h2"/><path d="M9 12h6l3 5"/><path d="M13 6h3"/>',
  spray:'<rect x="7" y="9" width="7" height="12" rx="1.5"/><path d="M10 9V6h3v3"/><path d="M13 5h4"/><path d="M15 3l2 2-2 2"/><line x1="17" y1="9" x2="21" y2="7"/><line x1="18" y1="12" x2="22" y2="11"/>',
  flask:'<path d="M10 3h4"/><path d="M11 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-6-10V3"/><line x1="7.5" y1="15" x2="16.5" y2="15"/>',
  bed:'<path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 19v2"/><path d="M21 19v2"/><path d="M3 14h18"/><rect x="5" y="9" width="6" height="3" rx="1"/>',
  glove:'<path d="M8 4a1.4 1.4 0 0 1 2.8 0v6.2h.7V3.2a1.4 1.4 0 0 1 2.8 0v7h.7V4.6a1.4 1.4 0 0 1 2.8 0V13a7 7 0 0 1-7 7h-.6a6 6 0 0 1-6-6v-3a1.4 1.4 0 0 1 2.8 0v1.4"/>',
  mask:'<path d="M3 10c2-3 6-5 9-5s7 2 9 5c-2 4-6 8-9 8s-7-4-9-8Z"/><path d="M3 10c2 1 6 2 9 2s7-1 9-2"/>',
  gown:'<path d="M9 3h6l1 4-2 1v13H8V8L6 7Z"/><line x1="12" y1="8" x2="12" y2="21"/>',
  monitor:'<rect x="3" y="5" width="18" height="12" rx="2"/><polyline points="6 12 9 12 10.5 8 13 15 14.5 12 18 12"/><line x1="9" y1="21" x2="15" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  thermometer:'<path d="M12 14.5V4a2 2 0 1 0-4 0v10.5a4 4 0 1 0 4 0Z"/><line x1="10" y1="7" x2="12" y2="7"/>',
  kit:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>',
  forceps:'<path d="M7 3c3 3 3 7 0 10"/><path d="M17 3c-3 3-3 7 0 10"/><line x1="7" y1="13" x2="4" y2="21"/><line x1="17" y1="13" x2="20" y2="21"/>',
  iv:'<path d="M8 3h8l-1 6H9Z"/><path d="M9 9c0 2 6 2 6 0"/><path d="M12 9v6"/><circle cx="12" cy="18" r="3"/>',
  vial:'<path d="M9 2h6"/><path d="M10 2v7l-3.5 9A2 2 0 0 0 8.4 21h7.2a2 2 0 0 0 1.9-2.6L14 9V2"/><line x1="8" y1="14" x2="16" y2="14"/>',
  sterilizer:'<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="8" cy="12.5" r="3"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="13" x2="18" y2="13"/><line x1="14" y1="16" x2="16.5" y2="16"/>',
};
function icon(name, cls=''){
  const inner = ICONS[name] || ICONS['info'];
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}">${inner}</svg>`;
}

/* ---------- Small helpers ---------- */
function qs(id){ return document.getElementById(id); }
function getParam(name){ return new URLSearchParams(window.location.search).get(name); }
function tintStyle(color){
  const map = { teal:['--teal-50','--teal-600'], blue:['--blue-50','--blue-600'], red:['--red-50','--red-600'], amber:['--amber-50','--amber-600'], green:['--green-50','--green-600'], navy:['--slate-100','--navy-900'] };
  const c = map[color] || map.teal;
  return `background:var(${c[0]});color:var(${c[1]})`;
}
function starsHTML(rating, count){
  const full = Math.round(rating);
  let s = '<div class="stars">';
  for(let i=1;i<=5;i++){ s += icon(i<=full ? 'star-filled':'star'); }
  s += `<span>${rating.toFixed(1)}${count!==undefined?` (${count})`:''}</span></div>`;
  return s;
}

/* ---------- Cart & Wishlist (in-memory demo state) ---------- */
let CART = [ { p:'p001', qty:2 }, { p:'p016', qty:1 }, { p:'p007', qty:1 } ];
let WISHLIST = ['p004','p012','p022'];

function cartCount(){ return CART.reduce((s,i)=> s + i.qty, 0); }
function cartSubtotal(){ return CART.reduce((s,i)=> s + (getProduct(i.p)?.price||0) * i.qty, 0); }
function updateCartBadges(){ document.querySelectorAll('.cart-badge-count').forEach(b => { b.textContent = cartCount(); }); }

function addToCart(id, qty=1, btn){
  const existing = CART.find(i=>i.p===id);
  if(existing) existing.qty += qty; else CART.push({ p:id, qty });
  updateCartBadges();
  const p = getProduct(id);
  showToast({ type:'success', title:'Added to cart', message:`${p.name} · ${qty} ${qty>1?'units':'unit'}` });
  if(btn){ btn.classList.add('anim-pop'); setTimeout(()=>btn.classList.remove('anim-pop'),400); }
  if(window.recalcCartPage) window.recalcCartPage();
}
function removeFromCart(id){
  CART = CART.filter(i=>i.p!==id);
  updateCartBadges();
  if(window.recalcCartPage) window.recalcCartPage();
}
function updateCartQty(id, qty){
  const it = CART.find(i=>i.p===id); if(it) it.qty = qty;
  updateCartBadges();
  if(window.recalcCartPage) window.recalcCartPage();
}
function toggleWishlist(id, btn){
  const idx = WISHLIST.indexOf(id);
  const p = getProduct(id);
  if(idx > -1){
    WISHLIST.splice(idx,1);
    if(btn){ btn.classList.remove('active'); btn.innerHTML = icon('heart'); }
    showToast({ type:'info', title:'Removed from wishlist', message:p.name });
  } else {
    WISHLIST.push(id);
    if(btn){ btn.classList.add('active'); btn.innerHTML = icon('heart-filled'); btn.classList.add('anim-pop'); setTimeout(()=>btn.classList.remove('anim-pop'),400); }
    showToast({ type:'success', title:'Saved to wishlist', message:p.name });
  }
  if(window.recalcWishlistPage) window.recalcWishlistPage();
}

document.addEventListener('click', (e) => {
  const qb = e.target.closest('[data-qty]');
  if(qb){
    const wrap = qb.closest('.qty-stepper');
    const span = wrap.querySelector('.qty-val');
    let val = parseInt(span.textContent, 10);
    val = qb.dataset.qty === 'inc' ? Math.min(val+1, 999) : Math.max(1, val-1);
    span.textContent = val;
    if(wrap.dataset.item) updateCartQty(wrap.dataset.item, val);
  }
  const rb = e.target.closest('[data-remove-item]');
  if(rb){
    const id = rb.dataset.removeItem;
    const row = rb.closest('[data-cart-row]');
    if(row){ row.style.transition='all .3s ease'; row.style.opacity='0'; row.style.transform='translateX(24px)'; setTimeout(()=>row.remove(), 280); }
    removeFromCart(id);
  }
});

/* ---------- Product card / grid rendering ---------- */
function productCardHTML(p){
  const cat = getCategory(p.category);
  const stockClass = p.stock===0 ? 'out' : p.stock<100 ? 'low' : 'in';
  const stockLabel = p.stock===0 ? 'Out of stock' : p.stock<100 ? `Low stock — ${p.stock} left` : 'In stock';
  const isWished = WISHLIST.includes(p.id);
  const badgeClass = p.badge==='Low Stock' ? 'warning' : p.badge==='New' ? 'info' : 'teal';
  return `
  <div class="product-card">
    <a href="product-detail.html?id=${p.id}" class="product-media" style="${tintStyle(cat.color)}">
      ${p.badge ? `<span class="badge badge-${badgeClass} p-badge">${p.badge}</span>` : ''}
      <button type="button" class="fav-btn ${isWished?'active':''}" onclick="event.preventDefault();toggleWishlist('${p.id}',this)" data-tip="Save for later">${icon(isWished?'heart-filled':'heart')}</button>
      <div class="icon-tile">${icon(p.icon)}</div>
    </a>
    <div class="product-body">
      <span class="product-cat">${cat.name}${p.rx?' · Rx':''}</span>
      <a href="product-detail.html?id=${p.id}"><h4 class="product-name">${p.name}</h4></a>
      <span class="product-meta mono">${p.sku} · ${p.unit}</span>
      ${starsHTML(p.rating, p.reviews)}
      <span class="stock-strip ${stockClass}">${icon('dot')}${stockLabel}</span>
      <div class="product-foot">
        <span class="product-price">${fmtMoney(p.price)}<br><small>/ ${p.unit}</small></span>
        <button type="button" class="add-cart-btn" onclick="addToCart('${p.id}',1,this)" data-tip="Add to cart">${icon('cart')}</button>
      </div>
    </div>
  </div>`;
}
function renderProductGrid(containerId, list){
  const el = qs(containerId); if(!el) return;
  el.innerHTML = list.length ? list.map(productCardHTML).join('') : '';
}
function skeletonCards(n){
  return Array.from({length:n}).map(()=>`<div class="skeleton skel-card"></div>`).join('');
}

/* ---------- Toasts ---------- */
function ensureToastStack(){
  let s = document.querySelector('.toast-stack');
  if(!s){ s = document.createElement('div'); s.className='toast-stack'; document.body.appendChild(s); }
  return s;
}
function showToast({ type='info', title='', message='', duration=4200 }){
  const stack = ensureToastStack();
  const t = document.createElement('div'); t.className = 'toast ' + type;
  const ic = type==='success' ? 'check-circle' : type==='error' ? 'x-circle' : type==='warning' ? 'alert-triangle' : 'info';
  t.innerHTML = `${icon(ic)}<div><strong>${title}</strong><p>${message}</p></div><button type="button" class="toast-close">${icon('x')}</button>`;
  t.querySelector('.toast-close').onclick = () => removeToast(t);
  stack.appendChild(t);
  setTimeout(() => removeToast(t), duration);
}
function removeToast(t){ if(!t.isConnected) return; t.classList.add('leaving'); setTimeout(()=>t.remove(), 260); }

/* ---------- Modals ---------- */
function openModal(id){ const m = qs(id); if(m){ m.classList.add('open'); document.body.style.overflow='hidden'; } }
function closeModal(id){ const m = qs(id); if(m){ m.classList.remove('open'); document.body.style.overflow=''; } }
document.addEventListener('click', (e) => {
  if(e.target.classList && e.target.classList.contains('modal-overlay')){ e.target.classList.remove('open'); document.body.style.overflow=''; }
  const closeBtn = e.target.closest('[data-modal-close]');
  if(closeBtn){ const m = closeBtn.closest('.modal-overlay'); if(m){ m.classList.remove('open'); document.body.style.overflow=''; } }
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){ document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open')); document.body.style.overflow=''; }
});
function confirmAction({ title='Are you sure?', message='', confirmLabel='Confirm', cancelLabel='Cancel', danger=false, onConfirm }){
  let overlay = qs('dynamicConfirmModal');
  if(overlay) overlay.remove();
  overlay = document.createElement('div'); overlay.className='modal-overlay'; overlay.id='dynamicConfirmModal';
  overlay.innerHTML = `<div class="modal">
    <div class="modal-head"><h3>${title}</h3><button type="button" data-modal-close class="icon-btn">${icon('x')}</button></div>
    <div class="modal-body"><p>${message}</p></div>
    <div class="modal-foot"><button type="button" class="btn btn-outline" data-modal-close>${cancelLabel}</button><button type="button" class="btn ${danger?'btn-danger':'btn-primary'}" id="dynamicConfirmBtn">${confirmLabel}</button></div>
  </div>`;
  document.body.appendChild(overlay);
  overlay.querySelector('#dynamicConfirmBtn').addEventListener('click', () => {
    closeModal('dynamicConfirmModal');
    if(onConfirm) onConfirm();
    setTimeout(()=>overlay.remove(), 300);
  });
  requestAnimationFrame(()=> openModal('dynamicConfirmModal'));
}

/* ---------- Dropdowns (account menu, notification bell, table row menus) ---------- */
function initDropdowns(){
  document.querySelectorAll('[data-dropdown]').forEach(dd => {
    const trigger = dd.querySelector('[data-dropdown-trigger]');
    const panel = dd.querySelector('[data-dropdown-panel]');
    if(!trigger || !panel || trigger.dataset.wired) return;
    trigger.dataset.wired = '1';
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = panel.classList.contains('open');
      closeAllDropdowns();
      if(!isOpen) panel.classList.add('open');
    });
  });
  if(!window._ddOutsideWired){
    window._ddOutsideWired = true;
    document.addEventListener('click', () => closeAllDropdowns());
  }
}
function closeAllDropdowns(){ document.querySelectorAll('[data-dropdown-panel].open').forEach(p=>p.classList.remove('open')); }

/* ---------- FAQ accordion ---------- */
function initFaqAccordion(){
  document.querySelectorAll('.faq-item .faq-q').forEach(q => {
    q.addEventListener('click', () => q.closest('.faq-item').classList.toggle('open'));
  });
}

/* ---------- Reveal-on-scroll + animated counters ---------- */
function initReveal(){
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:.15 });
  els.forEach(el => io.observe(el));
}
function initCounters(){
  const els = document.querySelectorAll('[data-count-to]');
  if(!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ animateCount(e.target); io.unobserve(e.target); } });
  }, { threshold:.4 });
  els.forEach(el => io.observe(el));
}
function animateCount(el){
  const to = parseFloat(el.dataset.countTo);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals,10) : 0;
  const dur = 1200; const start = performance.now();
  function step(now){
    const p = Math.min(1, (now-start)/dur);
    const eased = 1 - Math.pow(1-p, 3);
    const val = to * eased;
    el.textContent = prefix + val.toLocaleString('en-US', { minimumFractionDigits:decimals, maximumFractionDigits:decimals }) + suffix;
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ---------- File dropzone (real File API, no upload) ---------- */
function initDropzone(dropId, inputId, listId){
  const dz = qs(dropId), input = qs(inputId), list = qs(listId);
  if(!dz || !input) return;
  dz.addEventListener('click', () => input.click());
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('dragover'); handleFiles(e.dataTransfer.files, list); });
  input.addEventListener('change', () => handleFiles(input.files, list));
}
function handleFiles(files, list){
  if(!list) return;
  [...files].forEach(f => {
    const chip = document.createElement('div'); chip.className = 'file-chip';
    chip.innerHTML = `<div class="fc-icon">${icon('file-text')}</div><div class="fc-meta"><div class="fc-name">${f.name}</div><div class="fc-size">${(f.size/1024).toFixed(0)} KB</div></div><button type="button" class="fc-remove">${icon('x')}</button>`;
    chip.querySelector('.fc-remove').onclick = () => chip.remove();
    list.appendChild(chip);
    setTimeout(() => chip.classList.add('fc-success'), 650);
  });
}

/* ---------- Charts (hand-built SVG, no external chart lib) ---------- */
function renderBarChart(id, data){
  const el = qs(id); if(!el) return;
  const max = Math.max(...data.map(d=>d.value));
  el.innerHTML = `<div class="bar-chart">${data.map((d,i)=>`
    <div class="bar-col">
      <div class="bar" style="height:${Math.max(6, d.value/max*100)}%;animation-delay:${i*0.06}s" data-tip="${d.label}: ${typeof d.value==='number'?d.value.toLocaleString():d.value}"></div>
      <span class="bar-label">${d.label}</span>
    </div>`).join('')}</div>`;
}
function renderDonut(id, data, centerVal, centerLabel, size=180){
  const el = qs(id); if(!el) return;
  const r = size/2 - 16, c = 2*Math.PI*r, total = data.reduce((s,d)=>s+d.value,0);
  let offset = 0;
  const segs = data.map(d => {
    const len = (d.value/total) * c;
    const seg = `<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${d.color}" stroke-width="16" stroke-dasharray="${len} ${c-len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${size/2} ${size/2})"></circle>`;
    offset += len;
    return seg;
  }).join('');
  el.innerHTML = `<div class="donut-wrap"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${segs}</svg>
    <div class="donut-center"><div class="dc-val">${centerVal}</div><div class="dc-label">${centerLabel}</div></div></div>
    <div class="chart-legend" style="margin-top:18px">${data.map(d=>`<span class="legend-item"><span class="legend-dot" style="background:${d.color}"></span>${d.name} · ${d.value}%</span>`).join('')}</div>`;
}
function renderLineChart(id, data, color='#0E7C7B', h=220){
  const el = qs(id); if(!el) return;
  const w = 600, max = Math.max(...data.map(d=>d.v)), min = Math.min(...data.map(d=>d.v));
  const range = (max-min) || 1;
  const stepX = w/(data.length-1);
  const pts = data.map((d,i) => { const x=i*stepX; const y = h - ((d.v-min)/range)*(h-30) - 12; return [x,y]; });
  const path = pts.map((p,i)=> (i===0?'M':'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const area = path + ` L${w},${h} L0,${h} Z`;
  const gid = 'grad_' + id;
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:${h}px;overflow:visible">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity=".28"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#${gid})" stroke="none"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`).join('')}
  </svg>
  <div class="flex-between" style="margin-top:8px">${data.map(d=>`<span style="font-size:.68rem;color:var(--slate-500);font-family:var(--font-mono)">${d.m||d.d}</span>`).join('')}</div>`;
}

/* ---------- Notifications ---------- */
function notifIconInfo(type){
  switch(type){
    case 'order': return { icon:'package', tint:'teal' };
    case 'verification': return { icon:'shield-check', tint:'green' };
    case 'promo': return { icon:'dollar-sign', tint:'amber' };
    default: return { icon:'info', tint:'blue' };
  }
}
function notifItemHTML(n){
  const info = notifIconInfo(n.type);
  return `<div class="notif-item ${n.read?'':'unread'}"><div class="notif-icon" style="${tintStyle(info.tint)}">${icon(info.icon)}</div><div class="notif-text"><p><strong>${n.title}</strong></p><p>${n.message}</p><div class="notif-time">${n.time}</div></div></div>`;
}

/* ---------- Public marketing header / footer ---------- */
function renderPublicHeader(active, loggedIn){
  const el = qs('siteHeader'); if(!el) return;
  el.innerHTML = `
  <div class="header-inner">
    <a href="index.html" class="brand"><span class="brand-mark">${icon('shield-check')}</span><span>${BRAND.name}<small>${BRAND.tag}</small></span></a>
    <nav class="main-nav" id="mainNav">
      <a href="index.html" class="${active==='home'?'active':''}">Home</a>
      <a href="products.html" class="${active==='shop'?'active':''}">Shop</a>
      <a href="index.html#categories">Categories</a>
      <a href="index.html#verification">Verification</a>
      <a href="index.html#faq">FAQs</a>
      <a href="login.html" class="show-mobile">Log in</a>
      <a href="register.html" class="show-mobile">Get Verified</a>
    </nav>
    <div class="header-actions">
      ${loggedIn ? `
        <a href="cart.html" class="icon-btn icon-btn-badge hide-mobile" data-tip="Cart">${icon('cart')}<span class="count cart-badge-count">${cartCount()}</span></a>
        <a href="dashboard.html" class="btn btn-primary btn-sm hide-mobile">Dashboard</a>
      ` : `
        <a href="login.html" class="btn btn-ghost btn-sm hide-mobile">Log in</a>
        <a href="register.html" class="btn btn-primary btn-sm hide-mobile">Get Verified</a>
      `}
      <button class="hamburger" id="hamburgerBtn" aria-label="Menu"><span></span><span></span><span></span></button>
    </div>
  </div>`;
  const hb = qs('hamburgerBtn'), nav = qs('mainNav');
  hb.addEventListener('click', () => { hb.classList.toggle('open'); nav.classList.toggle('open'); });
}
function renderFooter(){
  const el = qs('siteFooter'); if(!el) return;
  el.innerHTML = `
  <div class="container">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="brand" style="color:#fff;margin-bottom:6px"><span class="brand-mark">${icon('shield-check')}</span><span>${BRAND.name}</span></a>
        <p style="color:var(--slate-400);font-size:.85rem;max-width:280px;margin-top:12px">A verified B2B distribution network connecting licensed clinics with trusted medical suppliers.</p>
        <div class="social-row">
          <a href="#" data-tip="Twitter / X">${icon('send')}</a>
          <a href="#" data-tip="LinkedIn">${icon('building')}</a>
          <a href="#" data-tip="Email us">${icon('mail')}</a>
        </div>
      </div>
      <div><h4>Shop</h4><ul>
        <li><a href="products.html">All Products</a></li>
        <li><a href="products.html?cat=ppe">PPE &amp; Protective</a></li>
        <li><a href="products.html?cat=pharma">Pharmaceuticals</a></li>
        <li><a href="products.html?cat=diagnostic">Diagnostic Equipment</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="index.html#about">About VerityMed</a></li>
        <li><a href="index.html#verification">Verification Process</a></li>
        <li><a href="index.html#testimonials">Customer Stories</a></li>
        <li><a href="index.html#faq">FAQs</a></li>
      </ul></div>
      <div><h4>Account</h4><ul>
        <li><a href="login.html">Log In</a></li>
        <li><a href="register.html">Register a Clinic</a></li>
        <li><a href="orders.html">Track an Order</a></li>
        <li><a href="pending-verification.html">Verification Status</a></li>
      </ul></div>
      <div><h4>Get in touch</h4><ul>
        <li>${BRAND.support}</li>
        <li>${BRAND.phone}</li>
        <li>Mon–Fri, 8am–7pm ET</li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span>© <span class="cur-year"></span> ${BRAND.name}. All rights reserved. Prototype for demonstration only — not a real store.</span>
      <div class="footer-badges">
        <span class="footer-badge">${icon('shield-check')} Licensed Distributor Network</span>
        <span class="footer-badge">${icon('lock')} SSL Secured</span>
      </div>
    </div>
  </div>`;
  document.querySelectorAll('.cur-year').forEach(e => e.textContent = new Date().getFullYear());
}

/* ---------- App shell: sidebar + topbar for dashboard / store account / admin ---------- */
const USER_NAV = [
  { group:'Shop', items:[
    { href:'dashboard.html', label:'Dashboard', icon:'home', key:'dashboard' },
    { href:'products.html', label:'Browse Products', icon:'grid', key:'products' },
    { href:'wishlist.html', label:'Wishlist', icon:'heart', key:'wishlist' },
  ]},
  { group:'Account', items:[
    { href:'orders.html', label:'My Orders', icon:'package', key:'orders' },
    { href:'notifications.html', label:'Notifications', icon:'bell', key:'notifications' },
    { href:'profile.html', label:'Profile', icon:'user', key:'profile' },
    { href:'settings.html', label:'Settings', icon:'settings', key:'settings' },
  ]},
];
const ADMIN_NAV = [
  { group:'Overview', items:[
    { href:'admin-dashboard.html', label:'Dashboard', icon:'home', key:'admin-dashboard' },
    { href:'admin-analytics.html', label:'Analytics', icon:'bar-chart', key:'admin-analytics' },
    { href:'admin-reports.html', label:'Reports', icon:'clipboard-check', key:'admin-reports' },
  ]},
  { group:'Verification', items:[
    { href:'admin-verification.html', label:'Document Verification', icon:'shield-check', key:'admin-verification', count: VERIFICATION_QUEUE.length },
  ]},
  { group:'Catalog', items:[
    { href:'admin-products.html', label:'Products', icon:'box', key:'admin-products' },
    { href:'admin-categories.html', label:'Categories', icon:'layers', key:'admin-categories' },
    { href:'admin-inventory.html', label:'Inventory', icon:'grid', key:'admin-inventory' },
  ]},
  { group:'Sales', items:[
    { href:'admin-orders.html', label:'Orders', icon:'package', key:'admin-orders' },
    { href:'admin-customers.html', label:'Customers', icon:'users', key:'admin-customers' },
    { href:'admin-users.html', label:'All Users', icon:'user', key:'admin-users' },
  ]},
  { group:'System', items:[
    { href:'admin-notifications.html', label:'Notifications', icon:'bell', key:'admin-notifications' },
    { href:'admin-settings.html', label:'Settings', icon:'settings', key:'admin-settings' },
  ]},
];
function mountAppShell(active, role){
  const nav = role === 'admin' ? ADMIN_NAV : USER_NAV;
  const sidebarEl = qs('appSidebar');
  const brandHref = role === 'admin' ? 'admin-dashboard.html' : 'dashboard.html';
  const userBlock = role === 'admin'
    ? `<div class="sidebar-user"><div class="avatar avatar-sm">SA</div><div class="su-meta"><div class="su-name">System Admin</div><div class="su-role">Administrator</div></div><a href="login.html" style="margin-left:auto;color:var(--slate-400)" data-tip="Log out">${icon('log-out')}</a></div>`
    : `<div class="sidebar-user"><div class="avatar avatar-sm">EM</div><div class="su-meta"><div class="su-name">Dr. Elena Marsh</div><div class="su-role">Harbor Family Clinic</div></div><a href="login.html" style="margin-left:auto;color:var(--slate-400)" data-tip="Log out">${icon('log-out')}</a></div>`;
  if(sidebarEl){
    sidebarEl.innerHTML = `
      <a href="${brandHref}" class="brand"><span class="brand-mark">${icon('shield-check')}</span><span>${BRAND.name}<small>${role==='admin'?'ADMIN CONSOLE':'PROVIDER PORTAL'}</small></span></a>
      <nav class="side-nav">
        ${nav.map(g=>`<div class="side-nav-group"><div class="side-nav-title">${g.group}</div>${g.items.map(it=>`<a href="${it.href}" class="${active===it.key?'active':''}">${icon(it.icon)}<span>${it.label}</span>${it.count?`<span class="nav-count">${it.count}</span>`:''}</a>`).join('')}</div>`).join('')}
      </nav>
      ${userBlock}`;
  }
  const topbarEl = qs('appTopbar');
  if(topbarEl){
    const notifData = role === 'admin' ? ADMIN_NOTIFICATIONS : NOTIFICATIONS;
    const unread = notifData.filter(n=>!n.read).length;
    topbarEl.innerHTML = `
    <div class="flex" style="align-items:center;gap:14px;min-width:0">
      <button class="hamburger sidebar-toggle" id="sidebarToggleBtn" aria-label="Toggle menu"><span></span><span></span><span></span></button>
      <div class="input-icon-wrap hide-mobile" style="width:320px">${icon('search')}<input class="form-control" placeholder="Search ${role==='admin'?'orders, users, products…':'products, orders…'}" id="topbarSearch"></div>
    </div>
    <div class="flex" style="align-items:center;gap:8px">
      <div class="dropdown" data-dropdown>
        <button type="button" class="icon-btn icon-btn-badge" data-dropdown-trigger data-tip="Notifications">${icon('bell', unread?'bell-shake':'')}${unread?`<span class="count">${unread}</span>`:''}</button>
        <div class="notif-panel" data-dropdown-panel>
          <div class="notif-panel-head"><h4>Notifications</h4><a href="${role==='admin'?'admin-notifications.html':'notifications.html'}" style="font-size:.76rem;color:var(--teal-600);font-weight:600">View all</a></div>
          <div class="notif-list">${notifData.slice(0,5).map(notifItemHTML).join('')}</div>
        </div>
      </div>
      ${role!=='admin' ? `<a href="cart.html" class="icon-btn icon-btn-badge" data-tip="Cart">${icon('cart')}<span class="count cart-badge-count">${cartCount()}</span></a>` : ''}
      <div class="dropdown" data-dropdown>
        <button type="button" class="flex" style="align-items:center;gap:8px" data-dropdown-trigger>
          <div class="avatar avatar-sm">${role==='admin'?'SA':'EM'}</div>
          <span class="hide-mobile" style="font-size:.8rem;font-weight:600;color:var(--slate-700)">${role==='admin'?'Admin':'Dr. Marsh'}</span>
          ${icon('chevron-down')}
        </button>
        <div class="dropdown-menu" data-dropdown-panel>
          <div class="dd-header"><div style="font-weight:700;font-size:.85rem">${role==='admin'?'System Admin':'Dr. Elena Marsh'}</div><div style="font-size:.75rem;color:var(--slate-500)">${role==='admin'?'admin@veritymed-demo.com':'e.marsh@harborclinic-demo.com'}</div></div>
          <div class="dd-divider"></div>
          ${role!=='admin' ? `<a href="profile.html">${icon('user')}Profile</a><a href="settings.html">${icon('settings')}Settings</a>` : `<a href="admin-settings.html">${icon('settings')}Settings</a>`}
          <div class="dd-divider"></div>
          <a href="login.html">${icon('log-out')}Log out</a>
        </div>
      </div>
    </div>`;
  }
  const tbs = qs('topbarSearch');
  if(tbs){ tbs.addEventListener('keydown', e => { if(e.key==='Enter' && tbs.value.trim()){ window.location.href = (role==='admin'?'admin-orders.html?q=':'products.html?q=') + encodeURIComponent(tbs.value.trim()); } }); }
  const toggleBtn = qs('sidebarToggleBtn');
  let overlay = document.querySelector('.sidebar-overlay');
  if(!overlay){ overlay = document.createElement('div'); overlay.className='sidebar-overlay'; document.body.appendChild(overlay); }
  if(toggleBtn){ toggleBtn.addEventListener('click', () => { sidebarEl.classList.toggle('open'); overlay.classList.toggle('open'); }); }
  overlay.addEventListener('click', () => { sidebarEl.classList.remove('open'); overlay.classList.remove('open'); });
  initDropdowns();
}

/* ---------- Global init ---------- */
window.addEventListener('load', () => {
  const l = document.querySelector('.page-loader');
  if(l){ setTimeout(()=>{ l.style.opacity='0'; setTimeout(()=>l.remove(), 300); }, 400); }
});
document.addEventListener('DOMContentLoaded', () => {
  initDropdowns();
  initFaqAccordion();
  initReveal();
  initCounters();
  updateCartBadges();
});
