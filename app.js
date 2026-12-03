'use strict';

const PLANS_CATALOG = [
  {
    id: 'prod-comp',
    title: 'Preparación Fitness Competitivo',
    category: 'coaching',
    tag: 'ATLETAS',
    desc: 'Programa integral para competir al máximo nivel: entrenamiento personalizado, nutrición optimizada, suplementación y coaching por categoría.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730323412399-1.png',
    url: 'https://pablodibellocoach.com/preparacion-fitness-competitivo'
  },
  {
    id: 'prod-hipertrofia',
    title: 'Hipertrofia: Ciencia y Evidencia',
    category: 'guias',
    tag: 'GUÍA PRO',
    desc: 'Guía completa desde los fundamentos fisiológicos y tipos de fibras hasta estrategias avanzadas para maximizar la ganancia muscular.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730473685532-3.png',
    url: 'https://pablodibellocoach.com/hipertrofia-ciencia-y-evidencia-'
  },
  {
    id: 'prod-acondicionamiento',
    title: 'Entrenamiento para Acondicionamiento Físico',
    category: 'coaching',
    tag: 'PERSONALIZADO',
    desc: 'Plan estructurado para mejorar fuerza, resistencia y flexibilidad junto con asesoría nutricional adaptada a tus metas.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730323848768-2.png',
    url: 'https://pablodibellocoach.com/entrenamiento-para-acondicionamiento-fisico'
  },
  {
    id: 'prod-deportivo',
    title: 'Entrenamiento Deportivo',
    category: 'coaching',
    tag: 'RENDIMIENTO',
    desc: 'Orientado a disciplinas deportivas específicas: agilidad, velocidad, fuerza explosiva y prevención de lesiones.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730323691784-4.png',
    url: 'https://pablodibellocoach.com/entrenamiento-deportivo'
  },
  {
    id: 'prod-nutricion',
    title: 'Plan de Nutrición y Suplementación',
    category: 'nutricion',
    tag: 'NUTRICIÓN',
    desc: 'Asesoría personalizada en alimentación y suplementación estratégica para potenciar tu rendimiento y composición corporal.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730323521793-3.png',
    url: 'https://pablodibellocoach.com/plan-de-nutricion-y-suplementacion'
  },
  {
    id: 'prod-instructores',
    title: 'Formación de Instructores y Gimnasios',
    category: 'profesionales',
    tag: 'CAPACITACIÓN',
    desc: 'Capacitación avanzada para profesionales: 3 Master Classes intensivas de 2 horas y guías de programación para gimnasios.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730323976695-5.png',
    url: 'https://pablodibellocoach.com/formacion-de-instructores-y-programacion-para-gimnasios'
  },
  {
    id: 'prod-gluteos',
    title: 'Nueva Guía de Glúteos',
    category: 'guias',
    tag: 'GUÍA PDF',
    desc: 'Selección biomecánica de ejercicios, progresión de cargas y estructura semanal enfocada en desarrollo de glúteos.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1742657793844-guiadegluteos.svg.webp',
    url: 'https://pablodibellocoach.com/nueva-guia-de-gluteos'
  },
  {
    id: 'prod-hombros',
    title: 'Guía de Entrenamiento de Hombros',
    category: 'guias',
    tag: 'DESCARGA GRATIS',
    desc: 'Compendio teórico-práctico en PowerPoint sobre anatomía, selección de ejercicios y salud articular del hombro.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1745413694816-guiadehombros.webp',
    url: 'https://pablodibellocoach.com/guia-de-etreamiento-de-hombros-'
  },
  {
    id: 'prod-superior',
    title: 'Guía de Entrenamiento del Tren Superior',
    category: 'guias',
    tag: 'GUÍA PDF',
    desc: 'Recurso descargable con técnicas probadas, estructura detallada y consejos clave para fuerza y tono en tren superior.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730470142617-1.png',
    url: 'https://pablodibellocoach.com/guia-de-entrenamiento-del-tren-superior-'
  },
  {
    id: 'prod-inferior',
    title: 'Guía de Entrenamiento del Tren Inferior',
    category: 'guias',
    tag: 'GUÍA PDF',
    desc: 'Ejercicios detallados con instrucciones claras y visuales para mejorar técnica, fuerza e hipertrofia de piernas.',
    img: 'https://cdn.zyrosite.com/cdn-ecommerce/store_01J9Z659B1CP6TZQE381MTE0M8%2Fassets%2F1730471214219-2.png',
    url: 'https://pablodibellocoach.com/guia-de-entrenamiento-del-tren-inferior-'
  }
];

const ADVISOR_MAP = {
  hipertrofia: 'prod-hipertrofia',
  competir: 'prod-comp',
  deporte: 'prod-deportivo',
  coach: 'prod-instructores'
};

let cart = [];

/* =========================================================
   1. VIDEO HERO (SOLO DESKTOP) + CURSOR + LENIS + SCROLLTRIGGER
   ========================================================= */
function initHeroVideo() {
  const wrap = document.getElementById('heroVideoWrap');
  const src = wrap?.dataset.videoSrc;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (!wrap || !src || window.innerWidth < 768 || saveData) return;

  const video = document.createElement('video');
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'metadata';

  const source = document.createElement('source');
  source.src = src;
  source.type = 'video/mp4';
  video.appendChild(source);
  wrap.insertBefore(video, wrap.querySelector('.hero__overlay'));
}

function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return;
  const glow = document.getElementById('cursorGlow');
  if (!glow || typeof gsap === 'undefined') return;

  const xTo = gsap.quickTo(glow, 'x', { duration: 0.45, ease: 'power3.out' });
  const yTo = gsap.quickTo(glow, 'y', { duration: 0.45, ease: 'power3.out' });

  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  }, { passive: true });
}

function initScrollAndMotion() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const isMobile = window.innerWidth < 768;

  if (!isMobile && typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId.length > 1) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -74 });
            document.getElementById('mainNav')?.classList.remove('is-open');
          }
        }
      });
    });
  } else {
    // En celulares usamos scroll táctil nativo (60-120fps) y anclas nativas
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId.length > 1) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.getElementById('mainNav')?.classList.remove('is-open');
          }
        }
      });
    });
  }

  // Barra de progreso
  gsap.to('#scrollProgressBar', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true
    }
  });

  // Hero: zoom y fade GPU (en desktop también aplica blur)
  const heroExit = {
    scale: isMobile ? 1.08 : 1.18,
    opacity: 0.25,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6
    }
  };
  if (!isMobile) heroExit.filter = 'blur(16px)';
  gsap.to('#heroVideoWrap', heroExit);

  gsap.to('#heroWatermark', {
    xPercent: -28,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // Banda cinética conducida por el scroll
  gsap.to('#kineticTrack', {
    xPercent: -25,
    ease: 'none',
    scrollTrigger: {
      trigger: '.kinetic-band',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // Parallax fuerte con rotación en fotos y orbes (escalado en móviles)
  document.querySelectorAll('[data-parallax-y]').forEach((el) => {
    const rawY = parseFloat(el.dataset.parallaxY || '0');
    const yVal = isMobile ? rawY * 0.35 : rawY;
    const rotVal = isMobile ? 0 : parseFloat(el.dataset.parallaxRotate || '0');
    gsap.fromTo(
      el,
      { y: -yVal * 0.6, rotation: -rotVal },
      {
        y: yVal,
        rotation: rotVal,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || document.body,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7
        }
      }
    );
  });

  // Transición 3D de perspectiva en DB-App
  const dbFrom = { rotateY: isMobile ? -8 : -18, rotateX: isMobile ? 4 : 10, scale: 0.92 };
  const dbTo = {
    rotateY: 0,
    rotateX: 0,
    scale: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#db-app',
      start: 'top 85%',
      end: 'center center',
      scrub: 0.8
    }
  };
  if (!isMobile) {
    dbFrom.filter = 'blur(8px)';
    dbTo.filter = 'blur(0px)';
  }
  gsap.fromTo('#dbappCard3D', dbFrom, dbTo);

  // Revelado de textos y tarjetas (en móviles sin filter:blur para 60fps)
  gsap.utils.toArray('.blur-reveal').forEach((el) => {
    const from = { y: isMobile ? 24 : 36, opacity: 0 };
    const to = {
      y: 0,
      opacity: 1,
      duration: isMobile ? 0.65 : 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
        once: isMobile
      }
    };
    if (!isMobile) {
      from.filter = 'blur(12px)';
      to.filter = 'blur(0px)';
    }
    gsap.fromTo(el, from, to);
  });

  // Fotos: máscara + zoom interno (sin blur en móviles)
  document.querySelectorAll('.photo-frame').forEach((frame) => {
    const img = frame.querySelector('img');
    const fromFrame = { clipPath: 'inset(18% 0% 18% 0%)', opacity: 0.35 };
    const toFrame = {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: isMobile ? 0.8 : 1.05,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: frame,
        start: 'top 86%',
        toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
        once: isMobile
      }
    };
    if (!isMobile) {
      fromFrame.filter = 'blur(12px)';
      toFrame.filter = 'blur(0px)';
    }
    gsap.fromTo(frame, fromFrame, toFrame);

    if (img) {
      gsap.fromTo(
        img,
        { scale: isMobile ? 1.14 : 1.24 },
        {
          scale: 1.0,
          duration: isMobile ? 0.9 : 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
            once: isMobile
          }
        }
      );
    }
  });
}

/* =========================================================
   2. CAÍDA PESADA DE LETRAS CON DESENFOQUE DE MOVIMIENTO
   ========================================================= */
function splitTextToDropChars(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent;
    if (!text.trim()) return document.createTextNode(text);

    const frag = document.createDocumentFragment();
    const tokens = text.split(/(\s+)/);

    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        frag.appendChild(document.createTextNode(' '));
        return;
      }

      const wordSpan = document.createElement('span');
      wordSpan.className = 'drop-word';

      for (const char of token) {
        const wrap = document.createElement('span');
        wrap.className = 'drop-char-wrap';

        const charSpan = document.createElement('span');
        charSpan.className = 'drop-char';
        charSpan.textContent = char;

        wrap.appendChild(charSpan);
        wordSpan.appendChild(wrap);
      }

      frag.appendChild(wordSpan);
    });

    return frag;
  }

  if (node.nodeType === Node.ELEMENT_NODE) {
    if (node.tagName === 'BR') return node.cloneNode();
    const clone = node.cloneNode(false);
    node.childNodes.forEach((child) => {
      clone.appendChild(splitTextToDropChars(child));
    });
    return clone;
  }

  return node.cloneNode(true);
}

function initHeavyDropText() {
  if (typeof gsap === 'undefined') return;

  document.querySelectorAll('[data-heavy-drop]').forEach((heading) => {
    const built = splitTextToDropChars(heading);
    heading.innerHTML = '';
    built.childNodes.forEach((child) => heading.appendChild(child));

    const chars = heading.querySelectorAll('.drop-char');
    const isHero = Boolean(heading.closest('.hero'));

    const isMobile = window.innerWidth < 768;
    const fromVars = {
      y: isMobile ? -90 : -170,
      rotationX: isMobile ? 40 : 62,
      scaleY: isMobile ? 1.25 : 1.42,
      opacity: 0
    };

    const toVars = {
      y: 0,
      rotationX: 0,
      scaleY: 1,
      opacity: 1,
      duration: isMobile ? 0.72 : 0.95,
      stagger: isMobile ? 0.02 : 0.03,
      ease: 'back.out(1.45)'
    };

    if (!isMobile) {
      fromVars.filter = 'blur(14px)';
      toVars.filter = 'blur(0px)';
    }

    if (isHero) {
      gsap.fromTo(chars, fromVars, { ...toVars, delay: 0.1 });
    } else {
      gsap.fromTo(chars, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: heading,
          start: 'top 84%',
          toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
          once: isMobile
        }
      });
    }
  });
}

/* =========================================================
   3. HERRAMIENTA 1: CALCULADORA DE 1RM & POWER LEVEL
   ========================================================= */
function initRmCalculator() {
  const form = document.getElementById('rmForm');
  const exerciseEl = document.getElementById('rmExercise');
  const weightEl = document.getElementById('rmWeight');
  const repsEl = document.getElementById('rmReps');
  const bwEl = document.getElementById('rmBodyweight');

  const maxDisplay = document.getElementById('rmMaxDisplay');
  const rankBadge = document.getElementById('rmRankBadge');
  const ratioDisplay = document.getElementById('rmRatioDisplay');
  const adviceEl = document.getElementById('rmAdvice');

  const z90 = document.getElementById('zone90');
  const z80 = document.getElementById('zone80');
  const z70 = document.getElementById('zone70');
  const z60 = document.getElementById('zone60');

  const compareSummary = document.getElementById('rmCompareSummary');
  const compareFill = document.getElementById('rmCompareFill');
  const comparePin = document.getElementById('rmComparePin');
  const normalRef = document.getElementById('rmNormalRef');
  const userRef = document.getElementById('rmUserRef');
  const eliteRef = document.getElementById('rmEliteRef');

  // Estándares de fuerza relativa (x Peso Corporal):
  // normal = ser humano promedio | intermedio | avanzado | elite = atleta de élite
  const STANDARDS = {
    squat:    { normal: 0.8,  intermedio: 1.25, avanzado: 1.65, elite: 2.1 },
    bench:    { normal: 0.6,  intermedio: 0.95, avanzado: 1.3,  elite: 1.6 },
    deadlift: { normal: 1.0,  intermedio: 1.5,  avanzado: 2.0,  elite: 2.5 },
    ohp:      { normal: 0.4,  intermedio: 0.65, avanzado: 0.85, elite: 1.1 }
  };

  function calculate() {
    const weight = Math.max(0, parseFloat(weightEl.value) || 0);
    const reps = Math.min(15, Math.max(1, parseInt(repsEl.value, 10) || 1));
    const bw = Math.max(30, parseFloat(bwEl.value) || 75);
    const ex = exerciseEl.value;

    // Promedio Epley + Brzycki para máxima precisión en 2-15 reps
    const epley = weight * (1 + reps / 30);
    const brzycki = weight * (36 / (37 - reps));
    const oneRm = reps === 1 ? weight : (epley + brzycki) / 2;
    const ratio = bw > 0 ? oneRm / bw : 0;

    maxDisplay.innerHTML = `${oneRm.toFixed(1)} <small>KG</small>`;
    ratioDisplay.textContent = `Ratio: ${ratio.toFixed(2)}x BW`;

    z90.textContent = `${(oneRm * 0.9).toFixed(1)} kg`;
    z80.textContent = `${(oneRm * 0.8).toFixed(1)} kg`;
    z70.textContent = `${(oneRm * 0.7).toFixed(1)} kg`;
    z60.textContent = `${(oneRm * 0.6).toFixed(1)} kg`;

    const std = STANDARDS[ex] || STANDARDS.squat;
    const normalKg = bw * std.normal;
    const eliteKg = bw * std.elite;

    if (normalRef) normalRef.textContent = `${normalKg.toFixed(1)} kg`;
    if (userRef) userRef.textContent = `${oneRm.toFixed(1)} kg`;
    if (eliteRef) eliteRef.textContent = `${eliteKg.toFixed(1)} kg`;

    // Porcentaje respecto a un humano normal y respecto a un atleta de élite
    const vsNormalPct = normalKg > 0 ? ((oneRm - normalKg) / normalKg) * 100 : 0;
    const elitePct = eliteKg > 0 ? (oneRm / eliteKg) * 100 : 0;

    if (compareSummary) {
      const normalText = vsNormalPct >= 0
        ? `+${Math.round(vsNormalPct)}% sobre un humano normal`
        : `${Math.round(vsNormalPct)}% vs humano normal`;
      compareSummary.textContent = `${normalText} · ${Math.round(elitePct)}% de un atleta élite`;
    }

    // Posición visual en la barra (0% = 0 kg, 100% = Atleta Élite)
    const barPct = Math.min(100, Math.max(4, elitePct));
    if (compareFill) compareFill.style.width = `${barPct}%`;
    if (comparePin) comparePin.style.left = `${barPct}%`;

    // Categorización integral
    let rank = 'NPC / INICIAL';
    let advice = 'Estás por debajo o cerca del promedio humano. Con una base técnica sólida vas a progresar rápido.';

    if (ratio >= std.elite * 1.1) {
      rank = 'LEVEL GOD';
      advice = 'Superaste el estándar de Atleta Élite. Estás en terreno competitivo de altísimo nivel.';
    } else if (ratio >= std.elite) {
      rank = 'ATLETA ÉLITE';
      advice = 'Nivel de Atleta Élite real. Ideal para periodización avanzada o preparación de torneo.';
    } else if (ratio >= std.avanzado) {
      rank = 'AVANZADO';
      advice = 'Mucho más fuerte que una persona promedio. Estás a un paso de las marcas de élite.';
    } else if (ratio >= std.intermedio) {
      rank = 'INTERMEDIO';
      advice = 'Superás claramente al humano promedio. Con sobrecarga progresiva estructurada seguís subiendo.';
    } else if (ratio >= std.normal) {
      rank = 'PRINCIPIANTE';
      advice = 'En la media saludable. Hora de farmear fuerza con un plan personalizado.';
    }

    rankBadge.textContent = rank;
    adviceEl.textContent = advice;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  [exerciseEl, weightEl, repsEl, bwEl].forEach((input) => {
    input?.addEventListener('input', calculate);
    input?.addEventListener('change', calculate);
  });

  calculate();
}

/* =========================================================
   4. HERRAMIENTA 2: RECOMENDADOR + CATÁLOGO & COMPRA DIRECTA
   ========================================================= */
function renderAdvisorRecommendation(goal = 'hipertrofia') {
  const container = document.getElementById('advisorResult');
  if (!container) return;

  const planId = ADVISOR_MAP[goal] || 'prod-hipertrofia';
  const plan = PLANS_CATALOG.find((p) => p.id === planId);
  if (!plan) return;

  container.innerHTML = `
    <div class="advisor-match">
      <img src="${plan.img}" alt="${plan.title}" />
      <div class="advisor-match__info">
        <small>RECOMENDADO PARA VOS</small>
        <h4>${plan.title}</h4>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="${plan.url}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Comprar Directo</a>
          <button type="button" class="btn btn--glass btn--sm" id="advAddCart">+ Al Carrito</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('advAddCart')?.addEventListener('click', () => addToCart(plan.id));
}

function initPlanAdvisor() {
  const container = document.getElementById('advisorGoal');
  if (!container) return;

  container.querySelectorAll('.adv-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.adv-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderAdvisorRecommendation(btn.dataset.goal);
    });
  });

  renderAdvisorRecommendation('hipertrofia');
}

function renderPlans(filter = 'all') {
  const grid = document.getElementById('plansGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PLANS_CATALOG
    : PLANS_CATALOG.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (plan) => `
      <article class="plan-card" data-category="${plan.category}">
        <div class="plan-card__media">
          <img src="${plan.img}" alt="${plan.title}" loading="lazy" />
          <span class="plan-card__tag">${plan.tag}</span>
        </div>
        <div class="plan-card__body">
          <h3 class="plan-card__title">${plan.title}</h3>
          <p class="plan-card__desc">${plan.desc}</p>
          <div class="plan-card__actions">
            <a href="${plan.url}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">
              Comprar
            </a>
            <button type="button" class="btn btn--glass btn--sm" data-add-cart="${plan.id}">
              + Al Carrito
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.addCart));
  });
}

function initPlanFilters() {
  const container = document.getElementById('planFilters');
  if (!container) return;

  container.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      container.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderPlans(chip.dataset.filter);
    });
  });
}

/* =========================================================
   5. CARRITO INTERACTIVO & COMPRA DIRECTA POR WHATSAPP
   ========================================================= */
function addToCart(planId) {
  const plan = PLANS_CATALOG.find((p) => p.id === planId);
  if (!plan) return;

  if (!cart.some((item) => item.id === planId)) {
    cart.push(plan);
  }
  updateCartUI();
  openCart();
}

function removeFromCart(planId) {
  cart = cart.filter((item) => item.id !== planId);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const waBtn = document.getElementById('checkoutWhatsappBtn');

  if (countEl) countEl.textContent = String(cart.length);
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Todavía no agregaste ningún plan o guía.</p>';
    if (waBtn) waBtn.disabled = true;
    return;
  }

  if (waBtn) waBtn.disabled = false;

  itemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}" />
        <div class="cart-item__info">
          <h5>${item.title}</h5>
          <a href="${item.url}" target="_blank" rel="noopener" class="muted">Ver en tienda →</a>
        </div>
        <button class="cart-item__remove" data-remove-cart="${item.id}" aria-label="Quitar">&times;</button>
      </div>
    `
    )
    .join('');

  itemsEl.querySelectorAll('[data-remove-cart]').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.removeCart));
  });
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  drawer?.classList.add('is-open');
  drawer?.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  drawer?.classList.remove('is-open');
  drawer?.setAttribute('aria-hidden', 'true');
}

function initCartDrawer() {
  document.getElementById('cartTrigger')?.addEventListener('click', openCart);
  document.getElementById('cartClose')?.addEventListener('click', closeCart);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCart);

  document.getElementById('checkoutWhatsappBtn')?.addEventListener('click', () => {
    if (cart.length === 0) return;
    const list = cart.map((i, idx) => `${idx + 1}. ${i.title}`).join('\n');
    const msg = encodeURIComponent(
      `Hola Pablo! Quiero comprar / consultar por estos planes desde la web:\n\n${list}`
    );
    window.open(`https://wa.me/543812068792?text=${msg}`, '_blank', 'noopener');
  });

  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('mainNav')?.classList.toggle('is-open');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroVideo();
  initCursorGlow();
  renderPlans('all');
  initPlanAdvisor();
  initPlanFilters();
  initRmCalculator();
  initCartDrawer();
  updateCartUI();
  initHeavyDropText();
  initScrollAndMotion();
});
