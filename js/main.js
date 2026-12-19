const CONFIG_PATH = 'data/config.json';

let config = null;

async function loadConfig() {
  try {
    const res = await fetch(CONFIG_PATH, { cache: 'no-cache' });
    if (!res.ok) throw new Error('Config not found');
    config = await res.json();
  } catch (err) {
    console.warn('Could not load config.json, using fallback data', err);
    config = getFallbackConfig();
  }
  init();
}

function getFallbackConfig() {
  return {
    brand: { tagline: 'Official GT & Challenge Racing Team', description: 'Eccellenza nel motorsport GT.', founded: 2018, hq: 'Modena, Italia' },
    team: [],
    cars: [],
    palmares: [],
    partners: [],
    contact: { email: 'info@fpcorse.team', phone: '+39 059 123 4567', address: 'Via dell\'Autodromo 12, 41126 Modena (MO), Italia' }
  };
}

/* ---------- Renderers ---------- */
function renderTeam() {
  const grid = document.getElementById('teamGrid');
  if (!grid || !config.team.length) return;
  grid.innerHTML = config.team.map((m, i) => `
    <div class="team-card reveal" style="transition-delay:${i * 0.1}s">
      <div class="team-card__number">${m.number}</div>
      <img src="${m.image}" alt="${m.name}" class="team-card__image">
      <div class="team-card__content">
        <span class="team-card__role">${m.role}</span>
        <h3 class="team-card__name">${m.name}</h3>
        <p class="team-card__bio">${m.bio}</p>
      </div>
    </div>
  `).join('');
}

function renderCars() {
  const grid = document.getElementById('carsGrid');
  if (!grid || !config.cars.length) return;
  grid.innerHTML = config.cars.map((c, i) => `
    <div class="car-card reveal" data-filter="${c.class.toLowerCase()}" style="transition-delay:${i * 0.08}s">
      <div class="car-card__badge">${c.badge}</div>
      <img src="${c.image}" alt="${c.name}" class="car-card__image">
      <div class="car-card__overlay"></div>
      <div class="car-card__content">
        <h3 class="car-card__name">${c.name}</h3>
        <span class="car-card__class">${c.class}</span>
        <div class="car-card__specs">
          ${c.stats.map(s => `
            <div class="car-card__stat">
              <span class="car-card__stat-label">${s.label}</span>
              <span class="car-card__stat-value">${s.value}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderPalmares() {
  const tl = document.getElementById('palmaresTimeline');
  if (!tl || !config.palmares.length) return;
  tl.innerHTML = config.palmares.map((p, i) => `
    <div class="timeline-item reveal" style="transition-delay:${i * 0.15}s">
      <span class="timeline__year">${p.year}</span>
      <h4 class="timeline__title">${p.title}</h4>
      <span class="timeline__event">${p.event}</span>
    </div>
  `).join('');
}

function renderPartners() {
  const grid = document.getElementById('partnersGrid');
  if (!grid || !config.partners.length) return;
  grid.innerHTML = config.partners.map(p => `
    <div class="partner-item" title="${p.name}">
      <img src="${p.image}" alt="${p.name} logo" loading="lazy">
    </div>
  `).join('');
}

function renderContact() {
  const elEmail = document.getElementById('contactEmail');
  const elPhone = document.getElementById('contactPhone');
  const elAddr = document.getElementById('contactAddress');
  if (config.contact) {
    if (elEmail) elEmail.textContent = config.contact.email;
    if (elPhone) elPhone.textContent = config.contact.phone;
    if (elAddr) elAddr.textContent = config.contact.address;
  }
  const elDesc = document.getElementById('heroDesc');
  if (elDesc && config.brand) elDesc.textContent = config.brand.description;
}

/* ---------- Stats counter ---------- */
function initCounters() {
  const stats = [
    { el: document.querySelector('[data-stat]').parentElement ? null : null }
  ];
  const targets = [
    { sel: '[data-stat]:nth-of-type(1)', val: config.brand.founded ? 2026 - config.brand.founded : 8 },
    { sel: '[data-stat]:nth-of-type(2)', val: config.cars.length || 3 },
    { sel: '[data-stat]:nth-of-type(3)', val: config.palmares.length || 4 },
    { sel: '[data-stat]:nth-of-type(4)', val: config.team.length || 4 }
  ];
  targets.forEach(({ sel, val }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    function tick(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * val);
      if (p < 1) requestAnimationFrame(tick);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { requestAnimationFrame(tick); io.disconnect(); }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  });
}

/* ---------- Scroll reveal ---------- */
function initReveals() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ---------- Header scroll state + active nav ---------- */
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['home', 'team', 'cars', 'palmares', 'partners', 'contact'];

function onScroll() {
  const scrolled = window.scrollY > 20;
  if (header) header.classList.toggle('header-scrolled', scrolled);

  let current = sections[0];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  }
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  let open = false;
  btn.addEventListener('click', () => {
    open = !open;
    menu.classList.toggle('hidden', !open);
    btn.innerHTML = open ? '<i class="fa-solid fa-times text-xl"></i>' : '<i class="fa-solid fa-bars text-xl"></i>';
  });
  document.querySelectorAll('#mobileMenu a').forEach(a => {
    a.addEventListener('click', () => { open = false; menu.classList.add('hidden'); btn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>'; });
  });
}

/* ---------- Card tilt effect ---------- */
function initTilt() {
  document.querySelectorAll('.team-card, .car-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (x - cx) / cx;
      const dy = (y - cy) / cy;
      card.style.transform = `perspective(600px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

/* ---------- Filter buttons ---------- */
function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.car-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => {
        b.classList.remove('bg-neonOrange', 'text-racingBlack', 'shadow-neon', 'filter-btn-active');
        b.classList.add('bg-transparent', 'border', 'border-racingBorder', 'text-zinc-300');
      });
      btn.classList.remove('bg-transparent', 'border', 'border-racingBorder', 'text-zinc-300');
      btn.classList.add('bg-neonOrange', 'text-racingBlack', 'shadow-neon', 'filter-btn-active');
      const filter = btn.dataset.filter;
      cards.forEach(c => {
        c.style.display = (filter === 'all' || c.dataset.filter === filter) ? '' : 'none';
        if (c.style.display === '') c.classList.add('reveal');
      });
    });
  });
}

/* ---------- Contact form ---------- */
function initForm() {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    msg.classList.remove('hidden');
    msg.textContent = `Messaggio inviato da ${data.name}. Il team FP Corse ti rispondera a breve.`;
    setTimeout(() => { msg.classList.add('hidden'); form.reset(); }, 5000);
  });
}

/* ---------- Year ---------- */
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

/* ---------- Brand link scroll ---------- */
document.getElementById('brandLink')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
});

function init() {
  renderTeam();
  renderCars();
  renderPalmares();
  renderPartners();
  renderContact();
  initCounters();
  initReveals();
  initMobileMenu();
  initTilt();
  initFilters();
  initForm();
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

loadConfig();
