"use strict";

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const PROJECTS = [
  {
    id: "pendulos",
    folderCode: "01 · CONTROL NO LINEAL",
    title: "Control No Lineal @ 500 Hz: Péndulo Doble y Simple Invertido",
    date: "Ago 2026 – Nov 2026",
    maturity: "Prototipo físico + Simulación",
    categories: ["embebidos", "automatizacion"],
    focal: "center 38%",
    summary:
      "Último proyecto de control avanzado: modelado físico en MATLAB e implementación sobre banco real (motor BLDC + encoders + ESP32 DevKit V1) con control digital en Doble Cascada PD a 500 Hz y swing-up Hamiltoniano.",
    tags: ["Doble Cascada PD", "500 Hz (Ts=2ms)", "MATLAB", "ESP32 DevKit V1", "Motor BLDC", "Swing-Up"],
    images: [
      "assets/img/pendulo_doble_real.webp",
      "assets/img/pendulo_rail.webp",
      "assets/img/pendulo_rig.webp",
      "assets/img/pendulo_plot.webp"
    ],
    video: {
      src: "assets/video/sim_pendulo_doble.mp4",
      poster: "assets/img/pendulo_plot.webp",
      label: "Simulación dinámica MATLAB · Doble Cascada PD @ 500 Hz"
    },
    details: [
      "Péndulo Doble (Oct – Nov 2026): Modelado dinámico completo (masas, longitudes e inercias reales) y control digital en Doble Cascada PD a 500 Hz sobre ESP32 DevKit V1 para los 4 estados de equilibrio.",
      "Péndulo Simple (Ago – Sep 2026): Banco físico en perfil de aluminio con transmisión por correa y encoders; maniobra de swing-up Hamiltoniano y control PD en cascada validado frente a simulación MATLAB.",
      "Validación experimental de rechazo a perturbaciones mecánicas dentro de los límites físicos reales del riel y actuador."
    ],
    links: [
      { label: "Ver comparativa y simulaciones", url: "#demo", external: false }
    ]
  },
  {
    id: "hexapodo",
    folderCode: "02 · ROBÓTICA 18 DOF",
    title: "Robot Hexápodo Omnidireccional 18 DOF (V2) e IoT",
    date: "Nov 2026",
    maturity: "CAD V2 + Simulación Bézier",
    categories: ["embebidos", "automatizacion"],
    focal: "center center",
    summary:
      "Diseño CAD V2 de robot caminante de 6 extremidades con cinemática inversa paramétrica 3-DOF por pata, marcha trípode coordinada con trayectorias Bézier, proyección SSM e IoT. Presentado en HGR Fest (UNAC).",
    tags: ["18 DOF", "Cinemática Inversa", "Bézier + SSM", "IoT", "Ponencia UNAC"],
    images: [
      "assets/img/hexapod_cad.webp",
      "assets/img/unac_expo.webp",
      "assets/img/mano_bionica.webp"
    ],
    video: {
      src: "assets/video/sim_hexapodo.mp4",
      poster: "assets/img/hexapod_cad.webp",
      label: "Simulación cinemática 18-DOF · Marcha trípode y polígono SSM"
    },
    details: [
      "Iteración CAD V2 optimizada para rigidez estructural y distribución de cargas en un robot caminante de 6 patas articuladas (18 grados de libertad).",
      "Programación de cinemática inversa paramétrica, marcha trípode coordinada con curvas Bézier y proyección del polígono de sustentación activa (SSM).",
      "Presentado como ponencia técnica en el HGR Fest de la Universidad Nacional del Callao (UNAC, Nov 2026). Complementado con desarrollo previo de mano biónica modular de 23 DOF (PIC18F57Q43)."
    ],
    links: [
      { label: "Ver simulación en sección Demos", url: "#demo", external: false }
    ]
  },
  {
    id: "scara",
    folderCode: "03 · SCARA / VISIÓN IA",
    title: "Brazo Robótico SCARA con Visión Artificial e IA",
    date: "Mar 2024 – Mar 2026",
    maturity: "Prototipo físico validado",
    categories: ["automatizacion", "embebidos", "datos"],
    focal: "center 30%",
    summary:
      "Manipulador industrial diseñado desde cero con cinemática directa/inversa en Python + C (PIC18F57Q43) y clasificación agroindustrial de manzanas con OpenCV, TensorFlow y YOLO.",
    tags: ["Python", "PIC18F57Q43", "OpenCV", "TensorFlow", "YOLO", "Fusion 360"],
    images: [
      "assets/img/scara_apple.webp",
      "assets/img/scara_full.webp",
      "assets/img/scara_gripper.webp",
      "assets/img/embedded_pic_drivers.webp",
      "assets/img/conida_expo.webp",
      "assets/img/coneimera_team.webp"
    ],
    details: [
      "Fase I (Mar – Ago 2024): Diseño mecánico completo, manufactura en impresión 3D con gripper adaptable, GUI en Python para cinemática directa e inversa y drivers en C sobre PIC18F57Q43.",
      "Fase II (Ene – Ago 2025): Integración de visión artificial e IA (OpenCV, TensorFlow y YOLO) para detección y clasificación cualitativa de manzanas en tiempo real.",
      "Validación externa: Presentado como póster técnico en CONEIMERA Trujillo (Ago 2025) y expuesto en CONIDA – Agencia Espacial del Perú (Mar 2026)."
    ],
    links: []
  },
  {
    id: "tanques_plc",
    folderCode: "04 · PLC / MODBUS HMI",
    title: "Balanceo de Tanques Industrial (PLC / HMI / Modbus TCP)",
    date: "Ago 2026 – Nov 2026",
    maturity: "CAD + Gemelo Digital HMI",
    categories: ["automatizacion"],
    focal: "center center",
    summary:
      "Diseño CAD de planta de tanques acoplados con bomba, electroválvula y canaletas DIN; lógica de control en Siemens TIA Portal (Ladder/SCL), Modbus TCP, HMI propia y despliegue IoT en Proxmox.",
    tags: ["Siemens TIA Portal", "Ladder / SCL", "Modbus TCP", "HMI", "Proxmox"],
    images: [
      "assets/img/tanques_cad.webp",
      "assets/img/dashboard_tanques_hmi.webp"
    ],
    details: [
      "Diseño CAD de banco industrial de balanceo de tanques integrando depósitos duales, electroválvula, bomba, sensórica de nivel y canaletas eléctricas DIN.",
      "Programación de la lógica de control en Siemens TIA Portal (Ladder y C), integración de sensores industriales, comunicación Modbus TCP y desarrollo de interfaz HMI propia.",
      "Complementado con despliegue de servidores locales IoT on-premise en máquinas virtuales con Proxmox sobre Linux (nodos ESP32/Raspberry Pi e interfaces web por IP local)."
    ],
    links: [
      { label: "Probar simulador HMI / Modbus TCP", url: "demos/sim_tanques_hmi.html", external: true }
    ]
  },
  {
    id: "kioscos",
    folderCode: "05 · RS485 / CAMPO",
    title: "Kioscos IA: Control RS485, Ingeniería Inversa y Tablero DIN",
    date: "Ago 2025 – Dic 2025",
    maturity: "Hardware comercial / campo",
    categories: ["automatizacion", "embebidos"],
    focal: "center 35%",
    summary:
      "Arquitectura PC–lockers inteligentes vía RS485 con telemetría/logs por canal aplicando ingeniería inversa a placa de 16 canales, más domótica SONOFF/MQTT y protección eléctrica en tablero DIN.",
    tags: ["RS485", "Ingeniería Inversa", "SONOFF / MQTT", "Tablero DIN", "BOM"],
    images: [
      "assets/img/kioscos_totem.webp",
      "assets/img/kioscos_pcb.webp",
      "assets/img/kioscos_logs.webp",
      "assets/img/kioscos_sonoff.webp"
    ],
    details: [
      "Desarrollo y validación de la arquitectura de control PC–lockers mediante RS485, aplicando ingeniería inversa sobre la placa de 16 canales para apertura automatizada y registro de telemetría/logs.",
      "Automatización integral del kiosco (encendido general, iluminación y accesos) con ecosistema SONOFF y MQTT sobre tablero eléctrico DIN.",
      "Integración de capacitores de recirculación y protección eléctrica para usuarios y equipos, además de elaboración de presupuestos (BOM) y cotizaciones."
    ],
    links: []
  },
  {
    id: "embebidos_gru",
    folderCode: "06 · PCB GRU / IOT",
    title: "Placa GRU (>85% ahorro) y Telemetría (PIC18F / ESP32)",
    date: "2025 – Presente",
    maturity: "PCBA + Telemetría Web",
    categories: ["embebidos", "datos"],
    focal: "center center",
    summary:
      "PCB totalmente ensamblado y producido para Teensy 4.1 (ahorro >85%), monitor PIC18F47Q10 + GLCD KS0108 + UART/JSON, firmware en Assembler y wearable ESP32 para bomberos.",
    tags: ["PCBA Teensy 4.1", "PIC18F47Q10", "ESP32 Wearable", "GLCD KS0108", "Assembler"],
    images: [
      "assets/img/dashboard_bomberos.webp",
      "assets/img/dashboard_pic_glcd.webp",
      "assets/img/embedded_pic_display.webp"
    ],
    details: [
      "Placa Propietaria GRU (Sep 2026 – Presente): Coordinación del PCB totalmente ensamblado y producido (Fusion 360 / Eagle) para Teensy 4.1 en la Liga Nacional de Robótica, reduciendo el costo unitario de +S/ 300 a USD $10 (>85% de ahorro).",
      "Telemetría Wearable para Bomberos (ESP32 Bíceps): Fusión sensorial MAX30102 (BPM/SpO₂/Temperatura) + MPU6050 (postura y alerta PASS de hombre caído) + GPS y trama JSON a 1–2 Hz.",
      "Monitor PIC18F47Q10 @ 32 MHz (C/MPLAB X) con pantalla gráfica KS0108 y gemelo digital web UART/JSON, más plataforma comercial de humedad en cultivos (2026) en Assembler."
    ],
    links: [
      { label: "Probar Dashboard Bomberos (ESP32)", url: "demos/bomberos_dashboard.html", external: true },
      { label: "Probar Monitor PIC18F47Q10 + GLCD", url: "demos/pic18f47q10_dashboard.html", external: true }
    ]
  },
  {
    id: "costos_bom",
    folderCode: "07 · COSTOS / CRM",
    title: "Motor de Costos/BOM Multi-Proveedor y CRM Automatizado",
    date: "2026",
    maturity: "Herramienta operativa",
    categories: ["datos", "automatizacion"],
    focal: "left top",
    summary:
      "Sistema de optimización de compras y costos de manufactura en Excel Avanzado, Python y SQL que compara automáticamente precios entre 4 proveedores locales (SAISAC, Tesla, Intech, Bracsan).",
    tags: ["Excel Avanzado", "Python", "SQL", "BOM / Costos", "CRM"],
    images: [
      "assets/img/dashboard_costos.webp"
    ],
    details: [
      "Motor de selección automática de precio óptimo multi-proveedor (SAISAC, Tesla, Intech, Bracsan) gestionando un BOM real de S/ 1,055.90 y 5,826 g distribuidos en 11 camas de impresión 3D.",
      "Estructurado como base de un CRM técnico para seguimiento de cotizaciones, materiales y tiempos de fabricación.",
      "Automatización de reportes y flujos de trabajo con Python, Excel Avanzado (Macquarie) y APIs para reducir trabajo manual repetitivo."
    ],
    links: []
  }
];

const HERO_SLIDES = [
  {
    img: "assets/img/pendulo_doble_real.webp",
    focal: "center 35%",
    title: "Control No Lineal @ 500 Hz — Péndulo Doble",
    sub: "Doble Cascada PD en ESP32 DevKit V1 + motor BLDC"
  },
  {
    img: "assets/img/unac_expo.webp",
    focal: "center 20%",
    title: "Robot Hexápodo 18 DOF — Ponencia HGR Fest UNAC",
    sub: "Cinemática inversa 3-DOF, marcha trípode Bézier e IoT"
  },
  {
    img: "assets/img/conida_expo.webp",
    focal: "center 32%",
    title: "Brazo Robótico SCARA — Exposición en CONIDA",
    sub: "Agencia Espacial del Perú · Visión Artificial YOLO/TensorFlow"
  },
  {
    img: "assets/img/kioscos_totem.webp",
    focal: "center 35%",
    title: "Kioscos IA — Control RS485 y Tablero DIN",
    sub: "Ingeniería inversa 16 canales, telemetría y domótica MQTT"
  },
  {
    img: "assets/img/dashboard_bomberos.webp",
    focal: "center center",
    title: "Telemetría Wearable ESP32 para Bomberos",
    sub: "Fusión sensorial MAX30102 + MPU6050 + alerta PASS + GPS"
  }
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const backgroundRegions = [
  document.getElementById("siteHeader"),
  document.getElementById("main-content"),
  document.querySelector(".site-footer")
].filter(Boolean);

const grid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectsLive = document.getElementById("projectsLive");

// Project modal elements
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const modalStage = projectModal ? projectModal.querySelector(".modal-stage") : null;
const modalMainImg = document.getElementById("modalMainImg");
const modalThumbs = document.getElementById("modalThumbs");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalTags = document.getElementById("modalTags");
const modalDetails = document.getElementById("modalDetails");
const modalVideoWrap = document.getElementById("modalVideoWrap");
const modalVideoLabel = document.getElementById("modalVideoLabel");
const modalVideo = document.getElementById("modalVideo");
const modalLinks = document.getElementById("modalLinks");

// Legal modal elements
const legalModal = document.getElementById("legalModal");
const openLegalBtn = document.getElementById("openLegalBtn");
const legalClose = document.getElementById("legalClose");

// Mobile drawer elements
const menuToggle = document.getElementById("menuToggle");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerClose = document.getElementById("drawerClose");
const drawerLinks = document.querySelectorAll(".drawer-link");

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

let activeDialog = null;
let activeTrigger = null;
let currentModalImages = [];
let currentModalImgIdx = 0;

function setBackgroundInert(isInert) {
  backgroundRegions.forEach((el) => {
    if ("inert" in el) {
      el.inert = isInert;
    } else if (isInert) {
      el.setAttribute("aria-hidden", "true");
    } else {
      el.removeAttribute("aria-hidden");
    }
  });
}

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute("hidden") && el.offsetParent !== null
  );
}

function openDialog(overlay, focusContainer, initialFocusEl, triggerEl) {
  if (activeDialog && activeDialog !== overlay) {
    closeActiveDialog(false);
  }
  activeDialog = overlay;
  activeTrigger = triggerEl || document.activeElement;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("dialog-open");
  setBackgroundInert(true);

  if (overlay === drawerBackdrop && menuToggle) {
    menuToggle.setAttribute("aria-expanded", "true");
  }

  const target = initialFocusEl || getFocusableElements(focusContainer)[0];
  if (target && typeof target.focus === "function") {
    target.focus();
  }
}

function closeActiveDialog(restoreFocus = true) {
  if (!activeDialog) return;
  const closing = activeDialog;
  activeDialog = null;

  if (closing === projectModal && modalVideo) {
    modalVideo.pause();
  }

  closing.classList.remove("open");
  closing.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dialog-open");
  setBackgroundInert(false);

  if (closing === drawerBackdrop && menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (restoreFocus && activeTrigger && typeof activeTrigger.focus === "function") {
    activeTrigger.focus();
  }
  activeTrigger = null;
}

// ==========================================
// HERO ANIMATED CAROUSEL (Pointer Events 1:1)
// ==========================================
const heroCarousel = document.getElementById("heroCarousel");
const heroSlideWrap = document.getElementById("heroSlideWrap");
const heroSlideImg = document.getElementById("heroSlideImg");
const heroSlideTitle = document.getElementById("heroSlideTitle");
const heroSlideSub = document.getElementById("heroSlideSub");
const heroDots = document.getElementById("heroDots");
const heroPrev = document.getElementById("heroPrev");
const heroNext = document.getElementById("heroNext");
const heroProgressBar = document.getElementById("heroProgressBar");

let heroIdx = 0;
let heroTimer = null;
const HERO_INTERVAL = 4800;

function restartHeroProgress() {
  if (!heroProgressBar) return;
  heroProgressBar.style.transition = "none";
  heroProgressBar.style.transform = "scaleX(0)";
  if (prefersReducedMotion) return;
  void heroProgressBar.offsetWidth;
  heroProgressBar.style.transition = `transform ${HERO_INTERVAL}ms linear`;
  heroProgressBar.style.transform = "scaleX(1)";
}

function showHeroSlide(index, immediate = false) {
  if (!heroSlideImg) return;
  heroIdx = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[heroIdx];

  const applySlide = () => {
    heroSlideImg.src = s.img;
    heroSlideImg.alt = s.title;
    heroSlideImg.style.objectPosition = s.focal || "center center";
    if (heroSlideTitle) heroSlideTitle.textContent = s.title;
    if (heroSlideSub) heroSlideSub.textContent = s.sub;
    heroSlideImg.style.opacity = "1";
  };

  if (prefersReducedMotion || immediate) {
    applySlide();
  } else {
    heroSlideImg.style.opacity = "0.22";
    setTimeout(applySlide, 140);
  }

  if (heroDots) {
    heroDots.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      const active = i === heroIdx;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  }
  restartHeroProgress();
}

function startHeroAutoplay() {
  if (prefersReducedMotion) return;
  clearInterval(heroTimer);
  restartHeroProgress();
  heroTimer = setInterval(() => showHeroSlide(heroIdx + 1), HERO_INTERVAL);
}

function stopHeroAutoplay() {
  clearInterval(heroTimer);
  if (heroProgressBar) {
    heroProgressBar.style.transition = "none";
  }
}

if (heroDots && heroSlideImg) {
  HERO_SLIDES.forEach((s, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Ver slide ${i + 1}: ${s.title}`);
    dot.setAttribute("aria-selected", String(i === 0));
    dot.addEventListener("click", () => {
      showHeroSlide(i);
      startHeroAutoplay();
    });
    heroDots.appendChild(dot);
  });

  if (heroPrev) {
    heroPrev.addEventListener("click", () => {
      showHeroSlide(heroIdx - 1);
      startHeroAutoplay();
    });
  }
  if (heroNext) {
    heroNext.addEventListener("click", () => {
      showHeroSlide(heroIdx + 1);
      startHeroAutoplay();
    });
  }

  if (heroSlideWrap) {
    let dragStartX = null;
    let pointerId = null;

    const resetHeroDrag = () => {
      dragStartX = null;
      pointerId = null;
      heroSlideImg.style.transform = "";
    };

    heroSlideWrap.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      dragStartX = e.clientX;
      pointerId = e.pointerId;
      heroSlideWrap.setPointerCapture(pointerId);
      stopHeroAutoplay();
    });

    heroSlideWrap.addEventListener("pointermove", (e) => {
      if (dragStartX === null || e.pointerId !== pointerId || prefersReducedMotion) return;
      const dx = e.clientX - dragStartX;
      heroSlideImg.style.transform = `translateX(${Math.max(-36, Math.min(36, dx * 0.25))}px)`;
    });

    heroSlideWrap.addEventListener("pointerup", (e) => {
      if (dragStartX === null || e.pointerId !== pointerId) return;
      const dx = e.clientX - dragStartX;
      resetHeroDrag();
      if (Math.abs(dx) > 40) {
        showHeroSlide(dx < 0 ? heroIdx + 1 : heroIdx - 1);
      }
      startHeroAutoplay();
    });

    heroSlideWrap.addEventListener("pointercancel", () => { resetHeroDrag(); startHeroAutoplay(); });
    heroSlideWrap.addEventListener("lostpointercapture", resetHeroDrag);
    window.addEventListener("blur", resetHeroDrag);
  }

  if (heroCarousel) {
    heroCarousel.addEventListener("mouseenter", stopHeroAutoplay);
    heroCarousel.addEventListener("mouseleave", startHeroAutoplay);
  }

  showHeroSlide(0, true);
  startHeroAutoplay();
}

// ==========================================
// RENDER PROJECTS (1 Featured + 3x2 Folders)
// ==========================================
function renderProjects(filter = "all") {
  if (!grid) return;
  grid.innerHTML = "";
  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  list.forEach((p, idx) => {
    const isFeatured = filter === "all" && idx === 0;
    const folder = document.createElement("div");
    folder.className = "project-folder card-enter" + (isFeatured ? " project-folder--featured" : "");
    folder.style.setProperty("--card-delay", `${Math.min(idx, 6) * 55}ms`);

    const hasDemo = p.links && p.links.some((l) => l.external);
    const hasVideo = Boolean(p.video);
    const badgeParts = [`${p.images.length} ${p.images.length === 1 ? "imagen" : "imágenes"}`];
    if (hasVideo) badgeParts.push("Simulación MP4");
    if (hasDemo) badgeParts.push("Demo web");

    const mediaHtml =
      isFeatured && p.video
        ? `<video autoplay muted loop playsinline preload="metadata" poster="${escHtml(p.video.poster)}">
             <source src="${escHtml(p.video.src)}" type="video/mp4" />
           </video>`
        : `<img
             src="${escHtml(p.images[0])}"
             alt="${escHtml(p.title)}"
             style="object-position: ${escHtml(p.focal || "center center")}"
             loading="lazy"
           />`;

    const highlightsHtml = isFeatured
      ? `<ul class="project-highlights">${p.details
          .slice(0, 2)
          .map((d) => `<li>${escHtml(d)}</li>`)
          .join("")}</ul>`
      : "";

    const ctaText = hasDemo
      ? "Abrir folder y demo"
      : hasVideo
      ? "Abrir folder y simulación"
      : "Abrir folder técnico";

    folder.innerHTML = `
      <div class="folder-tab" aria-hidden="true">${escHtml(p.folderCode)}</div>
      <article class="project-card${isFeatured ? " project-card--featured" : ""}">
        <div class="project-thumb">
          ${mediaHtml}
          <span class="project-meta-overlay">${escHtml(badgeParts.join(" · "))}</span>
        </div>
        <div class="project-body">
          <div>
            <span class="meta-line">${escHtml(p.date)}</span>
            <span class="project-maturity">· ${escHtml(p.maturity)}</span>
          </div>
          <h3>${escHtml(p.title)}</h3>
          <p>${escHtml(p.summary)}</p>
          ${highlightsHtml}
          <div class="tags">
            ${p.tags
              .slice(0, isFeatured ? 6 : 3)
              .map((t) => `<span class="tag">${escHtml(t)}</span>`)
              .join("")}
          </div>
          <div class="project-footer">
            <button type="button" class="project-trigger" aria-label="${escHtml(ctaText)}: ${escHtml(p.title)}">
              <span>${escHtml(ctaText)}</span>
              <span class="project-arrow" aria-hidden="true">&#8594;</span>
            </button>
          </div>
        </div>
      </article>
    `;

    const trigger = folder.querySelector(".project-trigger");
    trigger.addEventListener("click", () => openProjectModal(p, trigger));
    grid.appendChild(folder);
  });

  if (projectsLive) {
    projectsLive.textContent = `Mostrando ${list.length} ${list.length === 1 ? "proyecto" : "proyectos"}.`;
  }
}

// ==========================================
// PROJECT MODAL & GALLERY + INTEGRATED VIDEO
// ==========================================
function setModalImage(index) {
  if (!currentModalImages.length) return;
  currentModalImgIdx = (index + currentModalImages.length) % currentModalImages.length;
  modalMainImg.src = currentModalImages[currentModalImgIdx];

  modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((btn, idx) => {
    const isActive = idx === currentModalImgIdx;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function openProjectModal(project, triggerEl) {
  currentModalImages = project.images;
  currentModalImgIdx = 0;

  modalTitle.textContent = project.title;
  modalDate.textContent = `${project.folderCode} · ${project.date} · ${project.maturity}`;
  modalMainImg.src = project.images[0];
  modalMainImg.alt = project.title;

  const hasMultiple = project.images.length > 1;
  modalPrev.hidden = !hasMultiple;
  modalNext.hidden = !hasMultiple;

  modalThumbs.innerHTML = "";
  modalThumbs.hidden = !hasMultiple;
  if (hasMultiple) {
    project.images.forEach((src, idx) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "modal-thumb-btn" + (idx === 0 ? " active" : "");
      thumbBtn.setAttribute("aria-label", `Ver imagen ${idx + 1} de ${project.images.length}`);
      thumbBtn.setAttribute("aria-pressed", String(idx === 0));

      const img = document.createElement("img");
      img.src = src;
      img.alt = `${project.title} — vista ${idx + 1}`;
      thumbBtn.appendChild(img);

      thumbBtn.addEventListener("click", () => setModalImage(idx));
      modalThumbs.appendChild(thumbBtn);
    });
  }

  modalTags.innerHTML = project.tags.map((t) => `<span class="tag">${escHtml(t)}</span>`).join("");
  modalDetails.innerHTML = project.details.map((d) => `<li>${escHtml(d)}</li>`).join("");

  if (modalVideoWrap && modalVideo) {
    if (project.video) {
      modalVideoWrap.hidden = false;
      if (modalVideoLabel) modalVideoLabel.textContent = project.video.label;
      modalVideo.poster = project.video.poster;
      modalVideo.src = project.video.src;
      modalVideo.load();
    } else {
      modalVideoWrap.hidden = true;
      modalVideo.pause();
      modalVideo.removeAttribute("src");
    }
  }

  if (modalLinks) {
    modalLinks.innerHTML = "";
    (project.links || []).forEach((lnk) => {
      const a = document.createElement("a");
      a.href = lnk.url;
      a.className = lnk.external ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
      a.textContent = lnk.external ? `${lnk.label} ↗` : `${lnk.label} →`;
      if (lnk.external) {
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.addEventListener("click", () => closeActiveDialog(false));
      }
      modalLinks.appendChild(a);
    });
  }

  openDialog(projectModal, projectModal, modalClose, triggerEl);
}

// ==========================================
// FILTERS & DEEP-LINKING (?area= / ?filter=)
// ==========================================
function setActiveFilter(filterKey) {
  const validKeys = Array.from(filterBtns).map((b) => b.dataset.filter);
  const chosen = validKeys.includes(filterKey) ? filterKey : "all";
  filterBtns.forEach((b) => {
    const active = b.dataset.filter === chosen;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  renderProjects(chosen);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
});

const urlParams = new URLSearchParams(window.location.search);
const initialArea = urlParams.get("area") || urlParams.get("filter") || "all";
setActiveFilter(initialArea);

// ==========================================
// COPY EMAIL BUTTON
// ==========================================
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyEmailLive = document.getElementById("copyEmailLive");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "skamichep@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Correo copiado ✓";
      if (copyEmailLive) copyEmailLive.textContent = `Correo ${email} copiado al portapapeles.`;
      setTimeout(() => {
        copyEmailBtn.textContent = "Copiar correo";
      }, 2400);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  });
}

// ==========================================
// DIALOGS, SWIPE & KEYBOARD
// ==========================================
if (modalClose) {
  modalClose.addEventListener("click", () => closeActiveDialog(true));
}
if (modalPrev) {
  modalPrev.addEventListener("click", () => setModalImage(currentModalImgIdx - 1));
}
if (modalNext) {
  modalNext.addEventListener("click", () => setModalImage(currentModalImgIdx + 1));
}
if (projectModal) {
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeActiveDialog(true);
  });
}

if (modalStage) {
  let startX = null;
  let pointerId = null;

  const resetSwipe = () => {
    startX = null;
    pointerId = null;
  };

  modalStage.addEventListener("pointerdown", (e) => {
    if (currentModalImages.length <= 1 || e.target.closest("button")) return;
    startX = e.clientX;
    pointerId = e.pointerId;
    modalStage.setPointerCapture(pointerId);
  });

  modalStage.addEventListener("pointerup", (e) => {
    if (startX === null || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    resetSwipe();
    if (Math.abs(dx) > 40) {
      setModalImage(dx < 0 ? currentModalImgIdx + 1 : currentModalImgIdx - 1);
    }
  });

  modalStage.addEventListener("pointercancel", resetSwipe);
  modalStage.addEventListener("lostpointercapture", resetSwipe);
  window.addEventListener("blur", resetSwipe);
}

if (menuToggle && drawerBackdrop && mobileDrawer) {
  menuToggle.addEventListener("click", () => {
    openDialog(drawerBackdrop, mobileDrawer, drawerClose, menuToggle);
  });
  drawerClose.addEventListener("click", () => closeActiveDialog(true));
  drawerBackdrop.addEventListener("click", (e) => {
    if (e.target === drawerBackdrop) closeActiveDialog(true);
  });
  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => closeActiveDialog(false));
  });
}

if (openLegalBtn && legalModal && legalClose) {
  openLegalBtn.addEventListener("click", () => {
    openDialog(legalModal, legalModal, legalClose, openLegalBtn);
  });
  legalClose.addEventListener("click", () => closeActiveDialog(true));
  legalModal.addEventListener("click", (e) => {
    if (e.target === legalModal) closeActiveDialog(true);
  });
}

document.addEventListener("keydown", (e) => {
  if (!activeDialog) return;

  if (e.key === "Escape") {
    e.preventDefault();
    closeActiveDialog(true);
    return;
  }

  if (activeDialog === projectModal && currentModalImages.length > 1) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setModalImage(currentModalImgIdx + 1);
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setModalImage(currentModalImgIdx - 1);
      return;
    }
  }

  if (e.key === "Tab") {
    const scope = activeDialog === drawerBackdrop ? mobileDrawer : activeDialog;
    const focusables = getFocusableElements(scope);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// ==========================================
// SCROLL PROGRESS, SCROLLSPY, REVEAL & COUNTERS
// ==========================================
const scrollProgress = document.getElementById("scrollProgress");
const navSectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const trackedSections = navSectionLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function updateScrollUI() {
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
  }

  if (trackedSections.length) {
    const offset = window.scrollY + 140;
    let currentId = "";
    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= offset) currentId = sec.id;
    });
    navSectionLinks.forEach((a) => {
      const active = a.getAttribute("href") === `#${currentId}`;
      a.classList.toggle("is-active", active);
      if (active) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }
}

let scrollTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
    }
  },
  { passive: true }
);
updateScrollUI();

function animateCounter(el) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || el.dataset.counted === "1") return;
  el.dataset.counted = "1";
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";

  if (prefersReducedMotion) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }

  const duration = 750;
  const startTime = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(target * eased);
    el.textContent = `${prefix}${val}${suffix}`;
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = `${prefix}${target}${suffix}`;
    }
  }
  requestAnimationFrame(tick);
}

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
