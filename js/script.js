/* ---------------- Data ---------------- */
const PROJECTS = [
  {
    id:"seaview", num:"01", title:"Sea-View Residence", location:"Durban Coast, KZN",
    type:"Full Home Renovation", status:"Completed", cover:"images/hero-seaview.jpg",
    desc:"A full renovation of a coastal home, opening the living areas onto a pool deck with uninterrupted sea views, alongside new kitchens, bathrooms and a feature timber-slat wall through the living spaces.",
    gallery:["images/card-seaview-2.jpg","images/gallery-seaview-1.jpg","images/gallery-seaview-2.jpg","images/gallery-seaview-3.jpg","images/gallery-seaview-4.jpg","images/gallery-seaview-5.jpg","images/gallery-seaview-6.jpg"]
  },
  {
    id:"heritage", num:"02", title:"Berea Heritage Restoration", location:"Berea, Durban",
    type:"Heritage Restoration", status:"Completed", cover:"images/card-heritage.jpg",
    desc:"Restoration of a double-storey heritage home, pairing the original brick and timber detailing with new laser-cut screens, deep teal accent walls and restored parquet flooring throughout.",
    gallery:["images/gallery-heritage-1.jpg","images/gallery-heritage-2.jpg","images/gallery-heritage-3.jpg","images/gallery-heritage-4.jpg","images/gallery-heritage-5.jpg","images/gallery-heritage-6.jpg"]
  },
  {
    id:"terrazzo", num:"03", title:"Kitchen Renovations", location:"Durban &amp; Coastal KZN",
    type:"Kitchen Fit-Outs", status:"Ongoing", cover:"images/card-terrazzo.jpg",
    desc:"A selection of kitchen renovations across Durban homes — from open-plan terrazzo-topped kitchens with vaulted ceilings to more compact galley layouts, each fitted around how the household actually cooks and gathers.",
    gallery:["images/gallery-kitchen-bath-1.jpg","images/gallery-kitchen-bath-2.jpg","images/gallery-kitchen-bath-3.jpg","images/gallery-kitchen-bath-4.jpg"]
  },
  {
    id:"marblebath", num:"04", title:"Bathroom Renovations", location:"Durban &amp; Coastal KZN",
    type:"Bathroom Fit-Outs", status:"Ongoing", cover:"images/card-marblebath.jpg",
    desc:"Bathroom fit-outs ranging from marble-tiled en-suites to bold patterned-tile family bathrooms, covering waterproofing, tiling, sanitaryware and fittings from start to finish.",
    gallery:["images/gallery-kitchen-bath-5.jpg","images/gallery-kitchen-bath-6.jpg","images/gallery-bath-extra.jpg"]
  },
  {
    id:"family", num:"05", title:"Living &amp; Entertainment Spaces", location:"Durban &amp; Coastal KZN",
    type:"Interior Renovation", status:"Ongoing", cover:"images/card-family.jpg",
    desc:"Renovation work on family entertainment areas — pool decks, patterned-tile balconies and the interior finishes that connect indoor living spaces to the outdoors.",
    gallery:["images/gallery-family-2.jpg","images/gallery-family-3.jpg"]
  },
  {
    id:"aquakitchen", num:"06", title:"Aqua-Toned Interiors", location:"Durban &amp; Coastal KZN",
    type:"Kitchen &amp; Bathroom Renovation", status:"Ongoing", cover:"images/card-aquakitchen.jpg",
    desc:"A run of kitchens and bathrooms finished in a consistent soft-aqua palette, with open timber shelving and terrazzo-effect countertops.",
    gallery:["images/gallery-family-1.jpg"]
  }
];

/* ---------------- Page navigation ---------------- */
const pages = document.querySelectorAll('.page');
const navlinks = document.querySelectorAll('.navlink[data-page]');
function showPage(id, push=true){
  pages.forEach(p=>p.classList.toggle('active', p.id === 'page-'+id));
  navlinks.forEach(l=>l.classList.toggle('active', l.dataset.page === id));
  window.scrollTo({top:0, behavior:'auto'});
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('fuiLeft').style.display = id==='home' ? '' : 'none';
  document.getElementById('fuiRight').style.display = id==='home' ? '' : 'none';
  if(push) history.replaceState(null,'','#'+id);
  animateCounters(id);
}

/* Animated counters — guaranteed to run on page mount, never scroll-gated */
const reduceMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
function animateCounters(id){
  const nums = document.querySelectorAll('#page-'+id+' [data-final]');
  nums.forEach(el=>{
    const final = parseFloat(el.dataset.final);
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.final.includes('.') ? 1 : 0;
    if(reduceMotionMQ.matches){ el.textContent = final.toFixed(decimals) + suffix; return; }
    const duration = 900;
    const start = performance.now();
    function step(now){
      const p = Math.min((now-start)/duration, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = (final*eased).toFixed(decimals) + suffix;
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
document.querySelectorAll('[data-page]').forEach(el=>{
  el.addEventListener('click', e=>{
    e.preventDefault();
    showPage(el.dataset.page);
  });
});
window.addEventListener('load', ()=>{
  const h = location.hash.replace('#','');
  const valid = ['home','projects','gallery','services','about','contact','quote','account'];
  showPage(valid.includes(h) ? h : 'home', false);
});

/* Mobile menu */
document.getElementById('burgerBtn').addEventListener('click', ()=>document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mcloseBtn').addEventListener('click', ()=>document.getElementById('mobileMenu').classList.remove('open'));

/* Hero CTA scrolls to projects */
document.getElementById('heroCta').addEventListener('click', ()=>showPage('projects'));

/* ---------------- Build projects index page ---------------- */
const idxWrap = document.getElementById('projectIndex');
PROJECTS.forEach(p=>{
  const row = document.createElement('div');
  row.className = 'project-row';
  row.dataset.project = p.id;
  row.innerHTML = `
    <div class="pr-num">${p.num}</div>
    <div class="pr-info">
      <div class="project-title">${p.title}</div>
      <div class="pr-meta"><span>${p.location}</span><span>${p.type}</span><span>${p.status}</span></div>
      <div class="pr-view">View Project →</div>
    </div>
    <div class="project-thumb"><img src="${p.cover}" alt="${p.title}"></div>
  `;
  row.addEventListener('click', ()=>openDetail(p.id));
  idxWrap.appendChild(row);
});

/* ---------------- Project detail overlay ---------------- */
const overlay = document.getElementById('detailOverlay');
function openDetail(id){
  const p = PROJECTS.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('dHeroImg').src = p.cover;
  document.getElementById('dNum').textContent = 'PROJECT '+p.num;
  document.getElementById('dTitle').innerHTML = p.title;
  document.getElementById('dLocation').innerHTML = p.location;
  document.getElementById('dType').innerHTML = p.type;
  document.getElementById('dStatus').textContent = p.status;
  document.getElementById('dDesc').textContent = p.desc;
  const g = document.getElementById('dGallery');
  g.innerHTML = '';
  p.gallery.forEach((src,i)=>{
    const d = document.createElement('div');
    d.className = 'dg-item' + (i%3===0 ? ' tall':'');
    d.innerHTML = `<img src="${src}" alt="${p.title} detail">`;
    g.appendChild(d);
  });
  overlay.classList.add('open');
  document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-project]').forEach(el=>{
  el.addEventListener('click', ()=>openDetail(el.dataset.project));
});
document.getElementById('detailClose').addEventListener('click', ()=>{
  overlay.classList.remove('open');
  document.body.style.overflow='';
});

/* ---------------- Quote form -> mailto ---------------- */
document.getElementById('quoteForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('qName').value;
  const phone = document.getElementById('qPhone').value;
  const email = document.getElementById('qEmail').value;
  const type = document.getElementById('qType').value;
  const msg = document.getElementById('qMsg').value;
  const subject = encodeURIComponent(`Quote Request — ${type} — ${name}`);
  const body = encodeURIComponent(
`Name: ${name}
Phone: ${phone}
Email: ${email || 'n/a'}
Property Type: ${type}

Message:
${msg}`
  );
  window.location.href = `mailto:christo@cjkbuilding.co.za?subject=${subject}&body=${body}`;
  document.getElementById('formSuccess').classList.add('show');
});

/* ---------------- Gallery ---------------- */
const GALLERY = [
  {src:"images/hero-seaview.jpg", cat:"Sea-View Residence"},
  {src:"images/card-seaview-2.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-1.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-2.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-3.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-4.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-5.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-seaview-6.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-extra-1.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-extra-2.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-extra-3.jpg", cat:"Sea-View Residence"},
  {src:"images/gallery-bath-extra.jpg", cat:"Sea-View Residence"},
  {src:"images/card-heritage.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-1.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-2.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-3.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-4.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-5.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-heritage-6.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-12.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-15.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-5.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-6.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-7.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-8.jpg", cat:"Heritage Restoration"},
  {src:"images/gallery-extra-11.jpg", cat:"Heritage Restoration"},
  {src:"images/card-terrazzo.jpg", cat:"Kitchens"},
  {src:"images/gallery-kitchen-bath-1.jpg", cat:"Kitchens"},
  {src:"images/gallery-kitchen-bath-2.jpg", cat:"Kitchens"},
  {src:"images/gallery-kitchen-bath-3.jpg", cat:"Kitchens"},
  {src:"images/gallery-kitchen-bath-4.jpg", cat:"Kitchens"},
  {src:"images/gallery-extra-9.jpg", cat:"Kitchens"},
  {src:"images/gallery-extra-10.jpg", cat:"Kitchens"},
  {src:"images/gallery-extra-14.jpg", cat:"Kitchens"},
  {src:"images/gallery-extra-13.jpg", cat:"Kitchens"},
  {src:"images/card-aquakitchen.jpg", cat:"Kitchens"},
  {src:"images/gallery-family-1.jpg", cat:"Kitchens"},
  {src:"images/card-marblebath.jpg", cat:"Bathrooms"},
  {src:"images/gallery-kitchen-bath-5.jpg", cat:"Bathrooms"},
  {src:"images/gallery-kitchen-bath-6.jpg", cat:"Bathrooms"},
  {src:"images/card-family.jpg", cat:"Living Spaces"},
  {src:"images/gallery-family-2.jpg", cat:"Living Spaces"},
  {src:"images/gallery-family-3.jpg", cat:"Living Spaces"},
  {src:"images/gallery-extra-16.jpg", cat:"Living Spaces"},
  {src:"images/gallery-extra-17.jpg", cat:"Living Spaces"},
  {src:"images/gallery-extra-18.jpg", cat:"Living Spaces"}
];
const CATS = ["All", ...Array.from(new Set(GALLERY.map(g=>g.cat)))];
const filterWrap = document.getElementById('galleryFilters');
const galleryGrid = document.getElementById('galleryGrid');
let activeCat = "All";
function renderFilters(){
  filterWrap.innerHTML = '';
  CATS.forEach(c=>{
    const b = document.createElement('button');
    b.className = 'gfilter' + (c===activeCat ? ' active':'');
    b.textContent = c;
    b.addEventListener('click', ()=>{ activeCat = c; renderFilters(); renderGallery(); });
    filterWrap.appendChild(b);
  });
}
function renderGallery(){
  galleryGrid.innerHTML = '';
  GALLERY.filter(g=> activeCat==="All" || g.cat===activeCat).forEach(g=>{
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `<img src="${g.src}" loading="lazy" alt="${g.cat} — CJK Building">`;
    item.addEventListener('click', ()=>openLightbox(g.src));
    galleryGrid.appendChild(item);
  });
}
renderFilters();
renderGallery();

const lightbox = document.getElementById('lightbox');
function openLightbox(src){
  document.getElementById('lightboxImg').src = src;
  lightbox.classList.add('open');
}
document.getElementById('lightboxClose').addEventListener('click', ()=>lightbox.classList.remove('open'));
lightbox.addEventListener('click', e=>{ if(e.target===lightbox) lightbox.classList.remove('open'); });

/* ---------------- Account (demo, this-device-only) ---------------- */
function safeStorage(){
  try{ const k='__t'; localStorage.setItem(k,'1'); localStorage.removeItem(k); return localStorage; }
  catch(e){ return null; }
}
const store = safeStorage();
function getAccounts(){
  if(!store) return [];
  try{ return JSON.parse(store.getItem('cjk_demo_accounts') || '[]'); }catch(e){ return []; }
}
function saveAccounts(list){ if(store){ try{ store.setItem('cjk_demo_accounts', JSON.stringify(list)); }catch(e){} } }
function getSession(){
  if(!store) return null;
  try{ return JSON.parse(store.getItem('cjk_demo_session') || 'null'); }catch(e){ return null; }
}
function setSession(sess){ if(store){ try{ store.setItem('cjk_demo_session', JSON.stringify(sess)); }catch(e){} } }
function clearSession(){ if(store){ try{ store.removeItem('cjk_demo_session'); }catch(e){} } }

document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f=>f.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab+'Form').classList.add('active');
  });
});

function renderAccountView(){
  const sess = getSession();
  const out = document.getElementById('loggedOutView');
  const inn = document.getElementById('loggedInView');
  if(sess){
    out.style.display='none'; inn.style.display='block';
    document.getElementById('accountInitial').textContent = (sess.name||'?').charAt(0).toUpperCase();
    document.getElementById('accountWelcome').textContent = 'Welcome back, ' + sess.name.split(' ')[0] + '.';
  } else {
    out.style.display='block'; inn.style.display='none';
  }
}
renderAccountView();

document.getElementById('signupForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('suName').value.trim();
  const email = document.getElementById('suEmail').value.trim().toLowerCase();
  const pass = document.getElementById('suPass').value;
  const accounts = getAccounts();
  const err = document.getElementById('signupError');
  if(accounts.some(a=>a.email===email)){ err.classList.add('show'); return; }
  err.classList.remove('show');
  accounts.push({name, email, pass});
  saveAccounts(accounts);
  setSession({name, email});
  renderAccountView();
});

document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('liEmail').value.trim().toLowerCase();
  const pass = document.getElementById('liPass').value;
  const err = document.getElementById('loginError');
  const match = getAccounts().find(a=>a.email===email && a.pass===pass);
  if(!match){ err.classList.add('show'); return; }
  err.classList.remove('show');
  setSession({name:match.name, email:match.email});
  renderAccountView();
});

document.getElementById('logoutBtn').addEventListener('click', ()=>{
  clearSession();
  renderAccountView();
});

/* Prefill quote form from session when visiting Quote page */
document.querySelectorAll('[data-page="quote"]').forEach(el=>{
  el.addEventListener('click', ()=>{
    const sess = getSession();
    if(sess){
      const nameEl = document.getElementById('qName');
      const emailEl = document.getElementById('qEmail');
      if(nameEl && !nameEl.value) nameEl.value = sess.name;
      if(emailEl && !emailEl.value) emailEl.value = sess.email;
    }
  });
});

/* Hide floating quick-contact UI whenever the footer is in view, so it never overlaps footer content */
(function(){
  const footer = document.querySelector('footer');
  const left = document.getElementById('fuiLeft');
  const right = document.getElementById('fuiRight');
  if(!footer || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      left.classList.toggle('hide', en.isIntersecting);
      right.classList.toggle('hide', en.isIntersecting);
    });
  }, {threshold:0.01, rootMargin:'0px 0px -10px 0px'});
  io.observe(footer);
})();

/* ---------------- 3D parallax on hero scene ---------------- */
const scene = document.getElementById('scene');
const orbitCards = document.querySelectorAll('.orbit-card');
const centerCard = document.getElementById('centerCard');
let targetX=0, targetY=0, curX=0, curY=0;
let dragging=false, dragStartX=0, dragStartY=0, dragOffsetX=0, dragOffsetY=0, baseOffsetX=0, baseOffsetY=0;

function pointerMove(clientX, clientY){
  const rect = scene.getBoundingClientRect();
  const px = (clientX - rect.left)/rect.width - 0.5;
  const py = (clientY - rect.top)/rect.height - 0.5;
  targetX = px; targetY = py;
}
scene.addEventListener('mousemove', e=>{ if(!dragging) pointerMove(e.clientX, e.clientY); });
scene.addEventListener('mouseleave', ()=>{ targetX=0; targetY=0; });

scene.addEventListener('pointerdown', e=>{
  dragging = true;
  dragStartX = e.clientX; dragStartY = e.clientY;
  scene.setPointerCapture(e.pointerId);
});
scene.addEventListener('pointermove', e=>{
  if(!dragging) return;
  dragOffsetX = (e.clientX - dragStartX) / 6;
  dragOffsetY = (e.clientY - dragStartY) / 10;
});
window.addEventListener('pointerup', ()=>{
  if(!dragging) return;
  dragging = false;
  baseOffsetX += dragOffsetX;
  baseOffsetY += dragOffsetY;
  dragOffsetX = 0; dragOffsetY = 0;
});

function animateScene(){
  curX += (targetX - curX) * 0.06;
  curY += (targetY - curY) * 0.06;
  const dx = curX * 22 + baseOffsetX + dragOffsetX;
  const dy = curY * 14 + baseOffsetY + dragOffsetY;

  orbitCards.forEach((card, i)=>{
    const depth = [0.6, 1.1, 0.7, 1.0, 1.3][i] || 1;
    const rotY = (i % 2 === 0 ? -1 : 1) * (6 + i*1.5);
    card.style.transform = `translate3d(${dx*depth*-1}px, ${dy*depth*-1}px, 0) rotateY(${rotY + dx*0.15}deg) rotateZ(${(i%2===0?-1:1)*2}deg)`;
  });
  centerCard.style.transform = `translate(-50%,-50%) translate3d(${dx*0.25}px, ${dy*0.25}px, 0) rotateY(${dx*0.08}deg)`;

  requestAnimationFrame(animateScene);
}
animateScene();

/* ---------------- Particle field ---------------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W,H,DPR;
function resize(){
  DPR = Math.min(window.devicePixelRatio||1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W*DPR; canvas.height = H*DPR;
  canvas.style.width = W+'px'; canvas.style.height = H+'px';
  ctx.setTransform(DPR,0,0,DPR,0,0);
}
resize();
window.addEventListener('resize', resize);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmall = window.innerWidth < 760;
const COUNT = reduceMotion ? 0 : (isSmall ? 55 : 130);
let particles = [];
function makeParticle(){
  return {
    x: Math.random()*W, y: Math.random()*H,
    len: 6 + Math.random()*26,
    angle: Math.random()*Math.PI,
    speed: 0.05 + Math.random()*0.18,
    drift: (Math.random()-0.5)*0.06,
    alpha: 0.08 + Math.random()*0.4,
    hue: Math.random()<0.5 ? '100,119,255' : '168,180,255'
  };
}
for(let i=0;i<COUNT;i++) particles.push(makeParticle());

let mouseX=0, mouseY=0;
window.addEventListener('mousemove', e=>{ mouseX = (e.clientX/W - 0.5); mouseY = (e.clientY/H - 0.5); });

function drawParticles(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    p.y -= p.speed;
    p.x += p.drift;
    p.angle += 0.0015;
    if(p.y < -30){ p.y = H+30; p.x = Math.random()*W; }
    if(p.x < -30) p.x = W+30;
    if(p.x > W+30) p.x = -30;
    const px = p.x - mouseX*30;
    const py = p.y - mouseY*20;
    ctx.save();
    ctx.translate(px,py);
    ctx.rotate(p.angle);
    const grad = ctx.createLinearGradient(-p.len/2,0,p.len/2,0);
    grad.addColorStop(0, `rgba(${p.hue},0)`);
    grad.addColorStop(0.5, `rgba(${p.hue},${p.alpha})`);
    grad.addColorStop(1, `rgba(${p.hue},0)`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-p.len/2,0);
    ctx.lineTo(p.len/2,0);
    ctx.stroke();
    ctx.restore();
  });
  requestAnimationFrame(drawParticles);
}
if(COUNT>0) drawParticles();