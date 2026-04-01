
const DATA = [
  { img:'https://onuniverse-assets.imgix.net/9dfdf244-612e-48bb-9220-c0df85b802cb?fit=crop&w=700&auto=compress,format&q=80', client:'Island Roaster', date:'Feb 2026', alt:'Coffee product' },
  { img:'https://onuniverse-assets.imgix.net/85df4991-877c-4422-8ca1-162bab95a3d4?fit=crop&w=700&auto=compress,format&q=80', client:'Island Roaster', date:'Mar 2026', alt:'Food and drink' },
  { img:'https://onuniverse-assets.imgix.net/9bdf3e4f-6c94-443b-b502-83e3f066f5e4?fit=crop&w=700&auto=compress,format&q=80', client:'Misk Layali', date:'Mar 2026', alt:'Perfume bottle' },
  { img:'https://onuniverse-assets.imgix.net/415f2a4a-0f8a-4886-8742-edf6b7a6104a?fit=crop&w=700&auto=compress,format&q=80', client:'Island Roaster', date:'Feb 2026', alt:'Coffee' },
  { img:'https://onuniverse-assets.imgix.net/9fee5d21-f12a-4589-a07b-c9c59a8af63d?fit=crop&w=700&auto=compress,format&q=80', client:'Misk Layali', date:'Mar 2026', alt:'Perfume box' },
  { img:'https://onuniverse-assets.imgix.net/06a8935f-f5b6-43db-bcba-4e570c2a9b30?fit=crop&w=700&auto=compress,format&q=80', client:'Steak and Coffee Bar', date:'Jan 2025', alt:'Plated food' },
  { img:'https://onuniverse-assets.imgix.net/7080c2a0-07b2-4250-a7d5-b175a8161258?fit=crop&w=700&auto=compress,format&q=80', client:'Steak and Coffee Bar', date:'Jan 2025', alt:'Red cocktail' },
  { img:'https://onuniverse-assets.imgix.net/35519df3-5ad7-44a6-9d8b-544f0b265224?fit=crop&w=700&auto=compress,format&q=80', client:'Island Roaster', date:'Feb 2026', alt:'BW drink' }
];


// ── HERO LOAD ─────────────────────────────
setTimeout(()=>{ document.querySelector('.hero-bg').style.transform='scale(1)'; },100);

// ── TYPING ────────────────────────────────
const WORDS = ['products','brands','flavours','stories','moments','light'];
let wi=0,ci=0,del=false,t;
const tw = document.getElementById('tw');
function type() {
  const w = WORDS[wi];
  if (!del) { tw.textContent=w.slice(0,++ci); if(ci===w.length){del=true;t=2000;} else t=95+Math.random()*35; }
  else { tw.textContent=w.slice(0,--ci); if(ci===0){del=false;wi=(wi+1)%WORDS.length;t=280;} else t=48+Math.random()*18; }
  setTimeout(type, t);
}
setTimeout(type, 1600);

// ── PAGE ROUTING ──────────────────────────
function go(name) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById(name+'-page').classList.add('on');
  ['home','projects','contact'].forEach(n=>
    document.getElementById('nl-'+n).classList.toggle('on', n===name)
  );
  window.scrollTo({top:0,behavior:'instant'});
  setTimeout(initRV, 60);
}

// ── BUILD FEATURED ────────────────────────
function buildFeat() {
  const g = document.getElementById('feat-grid');
  g.innerHTML = [DATA[0],DATA[2],DATA[5]].map(p=>card(p,'pc')).join('');
}

// ── BUILD MASONRY ─────────────────────────
function buildMasonry(f) {
  const list = f==='all' ? DATA : DATA.filter(p=>p.client===f);
  document.getElementById('masonry').innerHTML = list.map(p=>card(p,'mc')).join('');
}
function filter(f, btn) {
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
  btn.classList.add('on');
  buildMasonry(f);
}

// ── CARD TEMPLATE ─────────────────────────
function card(p, cls) {
  const capClass = cls==='pc' ? 'pc-cap' : 'mc-cap';
  const cClass   = cls==='pc' ? 'pc-client' : 'mc-client';
  const dClass   = cls==='pc' ? 'pc-date' : 'mc-date';
  const expand   = cls==='pc' ? `<div class="pc-expand"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></div>` : '';
  return `<div class="${cls}" onclick="openLB('${p.img}','${p.client}','${p.date}')">
    <img src="${p.img}" alt="${p.alt}" loading="lazy">
    <div class="${capClass}">
      <div class="${cClass}">${p.client}</div>
      <div class="${dClass}">${p.date}</div>
    </div>${expand}
  </div>`;
}

// ── LIGHTBOX ──────────────────────────────
function openLB(src, client, date) {
  const hi = src.replace('w=700','w=1200');
  document.getElementById('lb-img').src = hi;
  document.getElementById('lb-client').textContent = client;
  document.getElementById('lb-date').textContent = date;
  document.getElementById('lb').classList.add('on');
  document.body.style.overflow='hidden';
}
function closeLB() {
  document.getElementById('lb').classList.remove('on');
  document.body.style.overflow='';
}
document.getElementById('lb').addEventListener('click', e => {
  if (e.target===document.getElementById('lb')) closeLB();
});
document.addEventListener('keydown', e => { if(e.key==='Escape') closeLB(); });

// ── FORM ──────────────────────────────────
function send(e) {
  e.preventDefault();
  const ok = document.getElementById('form-ok');
  ok.classList.add('on');
  e.target.querySelectorAll('input,textarea,select').forEach(el=>el.value='');
  setTimeout(()=>ok.classList.remove('on'), 6000);
}

// ── SCROLL REVEAL ─────────────────────────
function initRV() {
  const els = document.querySelectorAll('.rv:not(.vis)');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('vis'); io.unobserve(en.target); }
    });
  }, { threshold: 0.06 });
  els.forEach(el => io.observe(el));
}

// ── INIT ──────────────────────────────────
buildFeat();
buildMasonry('all');
initRV();