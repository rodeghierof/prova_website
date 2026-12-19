/* ============================================================
   FP CORSE — Interactive Motorsport Application
   Loads data/config.json on HTTP/GitHub Pages and falls back
   seamlessly to DEFAULT_CONFIG when opened via file://
   ============================================================ */

const DEFAULT_CONFIG = {
  brand: {
    name: 'FP Corse',
    tagline: 'Stagione 2026 · GT & Challenge',
    description: "Ingegneria da competizione, telemetria avanzata e determinazione assoluta. Competiamo ai massimi livelli nei campionati Gran Turismo e Challenge sui circuiti più iconici d'Europa.",
    founded: 2018,
    hq: 'Modena, Emilia-Romagna'
  },
  metrics: [
    { value: 8, suffix: '+', label: 'Stagioni Ufficiali' },
    { value: 18, suffix: '+', label: 'Podi Europei' },
    { value: 4, suffix: '', label: 'Vetture Competizione' },
    { value: 325, suffix: ' km/h', label: 'Velocità di Punta' }
  ],
  nextRace: {
    round: 'ROUND 03',
    name: 'Autodromo Nazionale Monza',
    event: '300 KM GT Endurance Cup',
    dateIso: '2027-04-18T13:00:00+02:00',
    location: 'Monza, Italia'
  },
  team: [
    {
      name: 'Matteo Rinaldi',
      role: 'Team Principal',
      bio: 'Oltre 15 anni nei campionati FIA GT. Dirige strategia sportiva, programmi clienti e sviluppo tecnico del reparto corse.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=700&auto=format&fit=crop',
      number: '01',
      badge: 'Direction'
    },
    {
      name: 'Davide Marchetti',
      role: 'Chief Race Engineer',
      bio: 'Specialista di dinamica del veicolo e setup aerodinamico per vetture GT3 ed endurance sui tracciati veloci.',
      image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=700&auto=format&fit=crop',
      number: '07',
      badge: 'Engineering'
    },
    {
      name: 'Chiara Bellini',
      role: 'Pilota Ufficiale GT3',
      bio: 'Costante sul passo gara e aggressiva in staccata. Protagonista nel Challenge Europa e nelle tappe italiane endurance.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=700&auto=format&fit=crop',
      number: '24',
      badge: 'Pro Driver'
    },
    {
      name: 'Elena Santoro',
      role: 'Performance & Telemetria',
      bio: 'Analizza dati CAN-bus in tempo reale, degrado gomme e finestre pit-stop per massimizzare ogni singolo stint.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=700&auto=format&fit=crop',
      number: '88',
      badge: 'Pit Wall'
    }
  ],
  cars: [
    {
      id: 'ferrari-f8-evo',
      name: 'Ferrari F8 GT Evo',
      category: ['gt3', 'challenge'],
      categoryLabel: 'GT3 / Challenge',
      badge: 'Ammiraglia',
      image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1200&auto=format&fit=crop',
      engine: 'V8 3.9L Biturbo',
      gearbox: 'Sequenziale 6 marce',
      power: '620 CV',
      weight: '1.250 kg',
      speed: '320 km/h',
      accel: '2,9 s',
      summary: 'Assetto sviluppato per il massimo carico aerodinamico nelle curve veloci di Mugello e Spa-Francorchamps.',
      ratings: { Accelerazione: 94, Aerodinamica: 92, Frenata: 95, 'Velocità Max': 93 }
    },
    {
      id: 'porsche-911-gt3-r',
      name: 'Porsche 911 GT3 R',
      category: ['gt3', 'endurance'],
      categoryLabel: 'GT3 / Endurance',
      badge: 'Endurance Spec',
      image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1200&auto=format&fit=crop',
      engine: 'Flat-6 4.2L Aspirato',
      gearbox: 'Sequenziale 6 marce',
      power: '565 CV',
      weight: '1.235 kg',
      speed: '308 km/h',
      accel: '3,0 s',
      summary: 'Precisione chirurgica in percorrenza e affidabilità assoluta sulle lunghe distanze da 6 e 24 ore.',
      ratings: { Accelerazione: 89, Aerodinamica: 96, Frenata: 94, 'Velocità Max': 88 }
    },
    {
      id: 'lamborghini-huracan-gt3',
      name: 'Lamborghini Huracán GT3',
      category: ['gt3', 'endurance'],
      categoryLabel: 'GT3 / Endurance',
      badge: 'Campione GT',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
      engine: 'V10 5.2L Aspirato',
      gearbox: 'Xtrac 6 marce',
      power: '600 CV',
      weight: '1.240 kg',
      speed: '315 km/h',
      accel: '2,9 s',
      summary: "Trazione meccanica aggressiva e risposta immediata dell'aspirato V10, ideale per sorpassi e ripartenze.",
      ratings: { Accelerazione: 92, Aerodinamica: 90, Frenata: 91, 'Velocità Max': 91 }
    },
    {
      id: 'ferrari-laferrari-corsa',
      name: 'Ferrari LaFerrari Corsa',
      category: ['challenge'],
      categoryLabel: 'Challenge / Track',
      badge: 'Special Lab',
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1200&auto=format&fit=crop',
      engine: 'V12 6.3L Hybrid KERS',
      gearbox: 'F1 Doppia Frizione 7m',
      power: '963 CV',
      weight: '1.255 kg',
      speed: '350 km/h',
      accel: '2,6 s',
      summary: 'Piattaforma laboratorio riservata a test privati, eventi hospitality e sessioni di sviluppo telemetrico.',
      ratings: { Accelerazione: 99, Aerodinamica: 95, Frenata: 97, 'Velocità Max': 99 }
    }
  ],
  calendar: [
    { round: 'R01', date: '14-15 MAR', circuit: 'Autodromo Enzo e Dino Ferrari', city: 'Imola, IT', format: 'Sprint · 2×50 min', status: 'completed', result: 'P2' },
    { round: 'R02', date: '04-05 APR', circuit: 'Autodromo Internazionale del Mugello', city: 'Scarperia, IT', format: 'Endurance · 3 ore', status: 'completed', result: 'P1' },
    { round: 'R03', date: '18-19 APR', circuit: 'Autodromo Nazionale Monza', city: 'Monza, IT', format: 'Endurance · 300 km', status: 'next', result: 'PROSSIMA' },
    { round: 'R04', date: '23-24 MAG', circuit: 'Circuit de Spa-Francorchamps', city: 'Stavelot, BE', format: 'Endurance · 6 ore', status: 'upcoming', result: 'IN ARRIVO' },
    { round: 'R05', date: '27-28 GIU', circuit: 'Autodromo Vallelunga', city: 'Campagnano, IT', format: 'Sprint · Finale', status: 'upcoming', result: 'IN ARRIVO' }
  ],
  palmares: [
    { year: '2026', result: '1° POSTO', title: 'Trofeo Primavera GT — Mugello', event: 'Endurance 3 Ore · Giro veloce in gara' },
    { year: '2025', result: 'CAMPIONI', title: 'Challenge Europa — Trofeo Pirelli', event: 'Classifica Team & 4 vittorie di tappa' },
    { year: '2024', result: 'PODIO', title: 'GT World Challenge Europe', event: 'Spa-Francorchamps · 2° di classe Endurance' },
    { year: '2023', result: 'CAMPIONI', title: 'Campionato Italiano Gran Turismo', event: 'Autodromo Nazionale Monza · Titolo Squadre' }
  ],
  partners: [
    { name: 'PIRELLI', tier: 'Official Tyre Partner' },
    { name: 'BREMBO', tier: 'Braking Systems' },
    { name: 'SPARCO', tier: 'Racewear & Safety' },
    { name: 'DALLARA', tier: 'Aero Engineering' },
    { name: 'OMP RACING', tier: 'Technical Gear' },
    { name: 'SHELL V-POWER', tier: 'Fuel & Lubricants' },
    { name: 'SABELT', tier: 'Harnesses & Seats' },
    { name: 'MOTEC', tier: 'Telemetry Systems' }
  ],
  contact: {
    email: 'info@fpcorse.team',
    phone: '+39 059 123 4567',
    address: 'Area Tecnica Motor Valley · Modena (MO), Italia',
    availability: 'Lun – Ven · 09:00 – 18:30 CET · Weekend di gara: supporto live',
    social: {
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      linkedin: 'https://linkedin.com'
    }
  }
};

let appConfig = DEFAULT_CONFIG;
let countdownTimer = null;

async function loadConfig() {
  if (window.location.protocol.startsWith('http')) {
    try {
      const res = await fetch('data/config.json', { cache: 'no-cache' });
      if (res.ok) {
        appConfig = await res.json();
      }
    } catch (_) {
      appConfig = DEFAULT_CONFIG;
    }
  }
  initApp();
}

/* ---------- Renderers ---------- */
function renderHero() {
  const { brand, metrics, nextRace } = appConfig;
  const taglineEl = document.getElementById('heroTagline');
  const descEl = document.getElementById('heroDesc');
  if (taglineEl && brand?.tagline) taglineEl.textContent = brand.tagline;
  if (descEl && brand?.description) descEl.textContent = brand.description;

  const metricsEl = document.getElementById('heroMetrics');
  if (metricsEl && Array.isArray(metrics)) {
    metricsEl.innerHTML = metrics.map((m) => `
      <div>
        <div class="font-display font-bold italic text-2xl sm:text-3xl text-white leading-none">
          <span class="counter" data-target="${m.value}">0</span><span class="text-ignition">${m.suffix || ''}</span>
        </div>
        <div class="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-400 mt-1.5">${m.label}</div>
      </div>
    `).join('');
  }

  if (nextRace) {
    const roundEl = document.getElementById('nextRaceRound');
    const nameEl = document.getElementById('nextRaceName');
    const eventEl = document.getElementById('nextRaceEvent');
    if (roundEl) roundEl.textContent = nextRace.round;
    if (nameEl) nameEl.textContent = nextRace.name;
    if (eventEl) eventEl.textContent = nextRace.event;
    startCountdown(nextRace.dateIso);
  }
}

function startCountdown(targetIso) {
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMins');
  if (!dEl || !hEl || !mEl) return;

  const targetTime = new Date(targetIso).getTime();
  const update = () => {
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    dEl.textContent = String(days).padStart(2, '0');
    hEl.textContent = String(hours).padStart(2, '0');
    mEl.textContent = String(mins).padStart(2, '0');
  };
  update();
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(update, 30000);
}

function renderTeam() {
  const grid = document.getElementById('teamGrid');
  if (!grid || !Array.isArray(appConfig.team)) return;

  grid.innerHTML = appConfig.team.map((member, idx) => `
    <article class="team-card reveal" style="transition-delay:${idx * 0.08}s">
      <div class="relative overflow-hidden bg-zinc-900">
        <img src="${member.image}" alt="${member.name} — ${member.role}" class="team-card-img" loading="lazy">
        <div class="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent"></div>
        <span class="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 bg-void/80 border border-white/15 text-zinc-200">
          ${member.badge}
        </span>
      </div>
      <div class="p-6">
        <div class="flex items-end justify-between gap-3 mb-3">
          <div>
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-ignition mb-1">${member.role}</div>
            <h4 class="font-display font-bold text-lg uppercase text-white leading-tight">${member.name}</h4>
          </div>
          <div class="driver-number" aria-hidden="true">${member.number}</div>
        </div>
        <p class="text-sm text-zinc-400 leading-relaxed">${member.bio}</p>
      </div>
    </article>
  `).join('');
}

function renderCars(filter = 'all') {
  const grid = document.getElementById('carsGrid');
  if (!grid || !Array.isArray(appConfig.cars)) return;

  const list = filter === 'all'
    ? appConfig.cars
    : appConfig.cars.filter((c) => c.category.includes(filter));

  grid.innerHTML = list.map((car) => `
    <article class="fleet-card reveal is-visible">
      <div class="fleet-card-media">
        <img src="${car.image}" alt="${car.name}" class="fleet-card-img" loading="lazy">
        <div class="fleet-card-gradient"></div>
        <div class="absolute top-4 left-4 flex items-center gap-2">
          <span class="px-3 py-1 bg-void/85 border border-ignition/60 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-ignition">
            ${car.badge}
          </span>
        </div>
        <div class="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
          <div>
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-300 mb-1">${car.categoryLabel}</div>
            <h3 class="font-display font-bold italic uppercase text-2xl sm:text-[1.7rem] text-white leading-none">${car.name}</h3>
          </div>
        </div>
      </div>

      <div class="p-6 flex flex-col flex-1 justify-between gap-5">
        <div class="grid grid-cols-4 gap-3 pb-5 border-b border-white/10">
          <div>
            <div class="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-500">Potenza</div>
            <div class="font-display font-bold text-sm sm:text-base text-white mt-0.5">${car.power}</div>
          </div>
          <div>
            <div class="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-500">Peso</div>
            <div class="font-display font-bold text-sm sm:text-base text-white mt-0.5">${car.weight}</div>
          </div>
          <div>
            <div class="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-500">V-Max</div>
            <div class="font-display font-bold text-sm sm:text-base text-white mt-0.5">${car.speed}</div>
          </div>
          <div>
            <div class="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-500">0-100</div>
            <div class="font-display font-bold text-sm sm:text-base text-ignition mt-0.5">${car.accel}</div>
          </div>
        </div>

        <div class="flex items-center justify-between gap-4">
          <div class="text-xs text-zinc-400 font-mono-tech truncate">${car.engine}</div>
          <button type="button" data-car-id="${car.id}" class="open-spec-btn inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.16em] text-ignition hover:text-white transition cursor-pointer shrink-0">
            <span>Scheda Tecnica</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.open-spec-btn').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.carId));
  });
}

function renderCalendar() {
  const list = document.getElementById('calendarList');
  if (!list || !Array.isArray(appConfig.calendar)) return;

  list.innerHTML = appConfig.calendar.map((item) => {
    const isNext = item.status === 'next';
    const isDone = item.status === 'completed';
    const badgeClass = isNext
      ? 'bg-ignition text-void font-bold'
      : isDone
        ? 'bg-white/10 text-white border border-white/15'
        : 'bg-transparent text-zinc-400 border border-white/10';

    return `
      <div class="calendar-row ${isNext ? 'is-next' : ''}">
        <div class="font-mono-tech text-xs font-bold ${isNext ? 'text-ignition' : 'text-zinc-500'}">${item.round}</div>
        <div class="font-mono-tech text-xs font-semibold text-white">${item.date}</div>
        <div class="col-span-2 md:col-span-1">
          <div class="font-display font-bold uppercase text-base text-white">${item.circuit}</div>
          <div class="text-xs text-zinc-400">${item.city}</div>
        </div>
        <div class="text-xs font-mono-tech text-zinc-400">${item.format}</div>
        <div class="flex md:justify-end">
          <span class="px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${badgeClass}">
            ${item.result}
          </span>
        </div>
      </div>
    `;
  }).join('');
}

function renderPalmares() {
  const container = document.getElementById('palmaresTimeline');
  if (!container || !Array.isArray(appConfig.palmares)) return;

  container.innerHTML = appConfig.palmares.map((item, idx) => {
    const isLeft = idx % 2 === 0;
    return `
      <div class="relative md:grid md:grid-cols-2 md:gap-12 reveal" style="transition-delay:${idx * 0.08}s">
        <div class="palmares-node" aria-hidden="true"></div>
        <div class="pl-11 md:pl-0 ${isLeft ? 'md:text-right md:pr-8' : 'md:col-start-2 md:pl-8'}">
          <div class="surface-card p-6 sm:p-7 inline-block w-full text-left ${isLeft ? 'md:text-right' : ''}">
            <div class="flex items-center gap-3 mb-3 ${isLeft ? 'md:justify-end' : ''}">
              <span class="font-display font-bold italic text-2xl text-ignition">${item.year}</span>
              <span class="px-2.5 py-0.5 border border-ignition/40 bg-ignition/10 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-ignition">${item.result}</span>
            </div>
            <h3 class="font-display font-bold uppercase text-lg sm:text-xl text-white mb-1.5">${item.title}</h3>
            <p class="text-sm text-zinc-400">${item.event}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderPartners() {
  const grid = document.getElementById('partnersGrid');
  if (!grid || !Array.isArray(appConfig.partners)) return;

  grid.innerHTML = appConfig.partners.map((p) => `
    <div class="partner-tile">
      <div class="partner-wordmark">${p.name}</div>
      <div class="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-zinc-500 mt-2 text-center">${p.tier}</div>
    </div>
  `).join('');
}

function renderContact() {
  const c = appConfig.contact;
  if (!c) return;
  const emailEl = document.getElementById('contactEmail');
  const phoneEl = document.getElementById('contactPhone');
  const addrEl = document.getElementById('contactAddress');
  const availEl = document.getElementById('contactAvailability');

  if (emailEl) {
    emailEl.textContent = c.email;
    emailEl.href = `mailto:${c.email}`;
  }
  if (phoneEl) {
    phoneEl.textContent = c.phone;
    phoneEl.href = `tel:${c.phone.replace(/\s+/g, '')}`;
  }
  if (addrEl) addrEl.textContent = c.address;
  if (availEl) availEl.textContent = c.availability || '';

  if (c.social) {
    const ig = document.getElementById('socialInstagram');
    const yt = document.getElementById('socialYoutube');
    const li = document.getElementById('socialLinkedin');
    if (ig && c.social.instagram) ig.href = c.social.instagram;
    if (yt && c.social.youtube) yt.href = c.social.youtube;
    if (li && c.social.linkedin) li.href = c.social.linkedin;
  }
}

/* ---------- Spec Modal ---------- */
function openSpecModal(carId) {
  const car = appConfig.cars.find((c) => c.id === carId);
  const modal = document.getElementById('specModal');
  if (!car || !modal) return;

  document.getElementById('modalCarImg').src = car.image;
  document.getElementById('modalCarImg').alt = car.name;
  document.getElementById('modalCarCat').textContent = `${car.categoryLabel} · ${car.badge}`;
  document.getElementById('modalCarName').textContent = car.name;
  document.getElementById('modalCarSummary').textContent = car.summary;

  const specs = [
    ['Motore', car.engine],
    ['Potenza', car.power],
    ['Trasmissione', car.gearbox],
    ['Peso a secco', car.weight],
    ['Velocità Max', car.speed],
    ['0–100 km/h', car.accel]
  ];
  document.getElementById('modalCarSpecs').innerHTML = specs.map(([label, val]) => `
    <div class="p-3.5 bg-white/[0.03] border border-white/10">
      <div class="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-zinc-500">${label}</div>
      <div class="font-display font-bold text-sm text-white mt-1">${val}</div>
    </div>
  `).join('');

  document.getElementById('modalCarRatings').innerHTML = Object.entries(car.ratings || {}).map(([label, val]) => `
    <div>
      <div class="flex items-center justify-between text-xs mb-1.5">
        <span class="font-mono-tech uppercase tracking-[0.14em] text-zinc-300">${label}</span>
        <span class="font-mono-tech font-bold text-ignition">${val}/100</span>
      </div>
      <div class="perf-bar-track">
        <div class="perf-bar-fill" data-bar="${val}"></div>
      </div>
    </div>
  `).join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    modal.querySelectorAll('.perf-bar-fill').forEach((bar) => {
      bar.style.width = `${bar.dataset.bar}%`;
    });
  });
}

function closeSpecModal() {
  const modal = document.getElementById('specModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModal() {
  const modal = document.getElementById('specModal');
  document.getElementById('closeModalBtn')?.addEventListener('click', closeSpecModal);
  document.getElementById('modalCta')?.addEventListener('click', closeSpecModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeSpecModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSpecModal();
  });
}

/* ---------- Filters ---------- */
function initFilters() {
  const buttons = document.querySelectorAll('.fleet-filter');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderCars(btn.dataset.filter);
    });
  });
}

/* ---------- Counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- Scroll Reveal ---------- */
function initReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
}

/* ---------- Scroll Spy & Progress Bar ---------- */
function initScrollEffects() {
  const header = document.getElementById('header');
  const progress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionIds = ['home', 'team', 'cars', 'calendar', 'palmares', 'partners', 'contact'];

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 24);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }

    let current = 'home';
    for (const id of sectionIds) {
      const sec = document.getElementById(id);
      if (sec && y >= sec.offsetTop - 160) current = id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile Navigation ---------- */
function initMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  const close = () => {
    menu.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<i class="fa-solid fa-bars text-base"></i>';
  };

  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !isHidden);
    btn.setAttribute('aria-expanded', String(isHidden));
    btn.innerHTML = isHidden
      ? '<i class="fa-solid fa-xmark text-lg"></i>'
      : '<i class="fa-solid fa-bars text-base"></i>';
  });

  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
}

/* ---------- Topic Pills & Form ---------- */
function initForm() {
  const pills = document.querySelectorAll('.topic-pill');
  const topicInput = document.getElementById('topicInput');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (topicInput) topicInput.value = pill.dataset.topic;
    });
  });

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const feedbackText = document.getElementById('formFeedbackText');
  if (!form || !feedback || !feedbackText) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    feedbackText.textContent = `Grazie ${data.name}. Richiesta "${data.topic}" registrata: il team FP Corse ti risponderà all'indirizzo ${data.email}.`;
    feedback.classList.remove('hidden');
    form.reset();
    pills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
    if (topicInput) topicInput.value = 'Partnership';
  });
}

function initApp() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderHero();
  renderTeam();
  renderCars();
  renderCalendar();
  renderPalmares();
  renderPartners();
  renderContact();
  initCounters();
  initFilters();
  initModal();
  initMobileMenu();
  initForm();
  initReveals();
  initScrollEffects();
}

document.addEventListener('DOMContentLoaded', loadConfig);
