const PROJECTS = [
  {
    id: "scara",
    title: "Brazo Robótico SCARA con Visión Artificial e IA",
    date: "Mar 2024 – Mar 2026",
    categories: ["robotica", "automatizacion", "embebidos", "datos"],
    summary:
      "Manipulador industrial diseñado desde cero con cinemática directa/inversa en Python + C (PIC18F57Q43) y clasificación agroindustrial de manzanas con OpenCV, TensorFlow y YOLO.",
    tags: ["Python", "C", "PIC18F57Q43", "OpenCV", "TensorFlow", "YOLO", "Fusion 360"],
    images: [
      "assets/img/scara_apple.jpg",
      "assets/img/scara_full.jpg",
      "assets/img/scara_gripper.jpg",
      "assets/img/embedded_pic_drivers.jpg",
      "assets/img/conida_expo.jpg",
      "assets/img/coneimera_team.jpg"
    ],
    details: [
      "Fase I (Mar – Ago 2024): Diseño mecánico completo, manufactura en impresión 3D con gripper adaptable, interfaz gráfica (GUI) en Python para cinemática directa e inversa y etapa de control/drivers en C sobre microcontrolador PIC18F57Q43.",
      "Fase II (Ene – Ago 2025): Integración de un módulo de visión artificial e IA (OpenCV, TensorFlow y YOLO) para detección y clasificación cualitativa de manzanas en tiempo real.",
      "Validación externa: Presentado como paper científico y póster en CONEIMERA Trujillo (Ago 2025) y expuesto como divulgación técnica STEM en CONIDA – Agencia Espacial del Perú (Mar 2026)."
    ]
  },
  {
    id: "kioscos",
    title: "Kioscos IA: Control RS485, Ingeniería Inversa y Domótica",
    date: "Ago 2025 – Dic 2025",
    categories: ["automatizacion", "embebidos"],
    summary:
      "Arquitectura completa PC–lockers inteligentes vía RS485 con telemetría/logs en tiempo real aplicando ingeniería inversa a una placa de 16 canales, más domótica SONOFF/MQTT y protección eléctrica.",
    tags: ["RS485", "Ingeniería Inversa", "Telemetría/Logs", "SONOFF", "MQTT", "Protección Eléctrica"],
    images: [
      "assets/img/kioscos_totem.jpg",
      "assets/img/kioscos_pcb.jpg",
      "assets/img/kioscos_logs.jpg",
      "assets/img/kioscos_sonoff.jpg"
    ],
    details: [
      "Desarrollo y validación de la arquitectura completa de control conectada directamente a PC mediante RS485, aplicando ingeniería inversa sobre el sistema embebido de los lockers para apertura/cierre automatizado y registro de telemetría/logs por canal.",
      "Automatización integral del kiosco (encendido general, iluminación y accesos de usuario con llaves) basada en el ecosistema SONOFF y MQTT en tablero eléctrico DIN.",
      "Integración de capacitores de recirculación y protección eléctrica para resguardar tanto a los usuarios como a los equipos instalados, además de elaboración de presupuestos (BOM) y cotizaciones."
    ]
  },
  {
    id: "pendulo_doble",
    title: "Control No Lineal: Péndulo Doble Invertido (Doble Cascada PD)",
    date: "Oct 2026 – Nov 2026",
    categories: ["robotica", "embebidos"],
    summary:
      "Modelado físico real desde CAD (5.42 kg, motor BLDC 48V + polea GT2), estudio hamiltoniano de región de captura (Catch Gate RK4) y control en Doble Cascada PD por asignación de polos a 500 Hz sobre ESP32-S3.",
    tags: ["Doble Cascada PD", "Física Hamiltoniana", "RK4 No Lineal", "MATLAB", "ESP32-S3", "Motor BLDC"],
    images: [
      "assets/img/pendulo_doble_real.jpg",
      "assets/img/pendulo_plot.jpg"
    ],
    details: [
      "Modelado dinámico exacto en MATLAB con masas e inercias reales medidas del CAD (carro 1.87 kg, barra 1 de 30 cm, barra 2 de 25 cm, inercia rotacional reflejada del motor BLDC J60BLS120-430A + GT2).",
      "Diseño de control en Doble Cascada PD por asignación de polos (discretización ZOH exacta a 500 Hz / Ts = 2 ms para ESP32-S3) estabilizando los 4 estados de equilibrio (UU, UD, DU, DD).",
      "Estudio Hamiltoniano (H = T + V) y mapeo sistemático de la Región de Atracción (Catch Gate) mediante integración RK4 no lineal exacta con límites físicos del riel (±55 cm)."
    ]
  },
  {
    id: "pendulo_simple",
    title: "Control Clásico y Swing-Up: Péndulo Simple Invertido",
    date: "Ago 2026 – Sep 2026",
    categories: ["robotica", "embebidos"],
    summary:
      "Diseño e implementación física de control PD en cascada con maniobra de swing-up sobre riel lineal de aluminio con carro móvil para estabilización rápida ante perturbaciones.",
    tags: ["Control PD Cascada", "Swing-Up", "Riel Lineal", "ESP32", "Encoders", "MATLAB"],
    images: [
      "assets/img/pendulo_rail.jpg",
      "assets/img/pendulo_rig.jpg"
    ],
    details: [
      "Construcción del banco de pruebas físico sobre perfil estructural de aluminio con carro móvil, transmisión por correa y lectura de encoders.",
      "Implementación de maniobra de levantamiento (swing-up) y lazos de control PD en cascada (lazo interno para el ángulo del péndulo y lazo externo para la posición del carro móvil).",
      "Validación experimental de rechazo a perturbaciones mecánicas y base hardware para el escalamiento posterior al péndulo doble."
    ]
  },
  {
    id: "mano",
    title: "Mano Biónica Traductora de Lenguaje de Señas (23 DOF)",
    date: "Ago 2025 – Dic 2025",
    categories: ["robotica", "embebidos"],
    summary:
      "Prótesis modular de 23 grados de libertad impresa en 3D capaz de traducir lenguaje hablado al abecedario de señas en tiempo real con arquitectura híbrida PIC18F57Q43 + Arduino.",
    tags: ["23 DOF", "Impresión 3D", "PIC18F57Q43", "Arduino", "I2C", "UART", "Fusion 360"],
    images: [
      "assets/img/mano_bionica.jpg",
      "assets/img/cad_3dprint.jpg"
    ],
    details: [
      "Diseño mecánico modular en Fusion 360 y manufactura aditiva (impresión 3D FDM) de una mano articulada de 23 grados de libertad accionada por tendones y banco de servomotores con fuente conmutada dedicada.",
      "Implementación de una arquitectura de control híbrida distribuida (PIC18F57Q43 y Arduino) optimizando la transferencia de comandos en tiempo real mediante buses I2C y UART.",
      "Validación física de posturas y traducción de comandos de voz al abecedario de señas."
    ]
  },
  {
    id: "hexapodo",
    title: "Robot Hexápodo Omnidireccional de 18 DOF (V2) e IoT",
    date: "Nov 2026",
    categories: ["robotica", "automatizacion", "embebidos"],
    summary:
      "Diseño CAD versión V2 de robot caminante de 6 patas con cinemática inversa paramétrica, marcha de trípode coordinada y control remoto IoT, presentado en HGR Fest (UNAC).",
    tags: ["18 DOF", "Diseño V2 CAD", "Cinemática Inversa", "IoT", "Ponencia UNAC"],
    images: [
      "assets/img/hexapod_cad.jpg",
      "assets/img/unac_expo.jpg"
    ],
    details: [
      "Iteración de diseño CAD V2 (estructura optimizada para estabilidad y distribución de cargas) de un robot caminante de 6 extremidades articuladas (18 grados de libertad).",
      "Programación de cinemática inversa paramétrica, generación de marcha de trípode coordinada y telemetría/comando inalámbrico mediante arquitectura IoT.",
      "Presentado como ponencia técnica en el HGR Fest de la Universidad Nacional del Callao (UNAC, Nov 2026)."
    ]
  },
  {
    id: "tanques_plc",
    title: "Automatización Industrial: Balanceo de Tanques (PLC / HMI / Modbus TCP)",
    date: "Ago 2026 – Nov 2026",
    categories: ["automatizacion"],
    summary:
      "Diseño CAD de planta de tanques acoplados con válvulas, bomba y canaletas DIN; control automático en Siemens TIA Portal (Ladder/C), sensores industriales, Modbus TCP y HMI propia.",
    tags: ["Siemens TIA Portal", "Ladder / C", "Modbus TCP", "HMI Propia", "CAD Tanques", "Proxmox / IoT"],
    images: [
      "assets/img/tanques_cad.jpg"
    ],
    details: [
      "Diseño CAD de banco industrial de balanceo de tanques integrando depósitos duales, electroválvula, bomba, sensórica de nivel y canaletas eléctricas DIN.",
      "Programación de la lógica de control en Siemens TIA Portal (Ladder y C), integración de sensores industriales con módulos comerciales, comunicación Modbus TCP y desarrollo de una interfaz HMI propia.",
      "Complementado con experiencia desplegando servidores locales IoT on-premise en máquinas virtuales con Proxmox sobre Linux (nodos ESP32/Raspberry Pi e interfaces web HTML por IP local)."
    ]
  },
  {
    id: "crm_dashboard",
    title: "Dashboards: Costos/BOM, Bomberos (ESP32), GLCD y CRM con IA",
    date: "2026",
    categories: ["datos", "automatizacion", "embebidos"],
    summary:
      "Dashboard de optimización de costos multi-proveedor (Excel/Python/CRM), central de telemetría wearable para bomberos (ESP32 + MAX30102 + MPU6050 + GPS) y dashboard web UART/JSON para PIC18F47Q10.",
    tags: ["Excel Avanzado", "Python", "SQL", "Telemetría Bomberos", "CRM", "Skills IA"],
    images: [
      "assets/img/dashboard_costos.png",
      "assets/img/dashboard_bomberos.jpg",
      "assets/img/dashboard_pic_glcd.jpg"
    ],
    details: [
      "Dashboard de Costos y BOM (Manufactura Personalizada): Motor de selección automática de precio óptimo multi-proveedor (SAISAC, Tesla, Intech, Bracsan) para S/ 1,055.90 y 5,826 g en 11 camas 3D, orientado a un CRM completo.",
      "Central de Telemetría Wearable para Bomberos (ESP32 Bíceps): Dashboard en tiempo real con fusión sensorial MAX30102 (BPM/SpO₂/Temperatura), MPU6050 (postura/hombre caído PASS), mapa GPS en vivo y trama JSON 1–2 Hz.",
      "Vista Dual GLCD KS0108 + Telemetría Web (PIC18F47Q10) y creación de skills de IA (Gemini / Antigravity) para automatización de dashboards, CRM y prototipado CAD."
    ]
  },
  {
    id: "embebidos_pic_gru",
    title: "Sistemas Embebidos (PIC18F / GLCD / Assembler) y Placa GRU",
    date: "2025 – Presente",
    categories: ["embebidos"],
    summary:
      "Vista dual GLCD KS0108 + Telemetría Web en PIC18F47Q10 @ 32 MHz (DS18B20 12-bit, UART/JSON), proyectos con PIC18F57Q43, firmware comercial en Assembler (MPLAB X) y placa GRU (Teensy 4.1).",
    tags: ["PIC18F47Q10 / Q43", "GLCD KS0108", "Assembler", "MPLAB X", "Teensy 4.1 (GRU)", "Osciloscopio"],
    images: [
      "assets/img/dashboard_pic_glcd.jpg",
      "assets/img/embedded_pic_display.jpg"
    ],
    details: [
      "Termómetro con Histograma y Gemelo Digital (PIC18F47Q10 @ 32 MHz): Firmware en C/MPLAB X con display gráfico Samsung KS0108 (128×64), sensor 1-Wire DS18B20 (12-bit), interrupciones INT0/INT1 y enlace serie UART 9600 8N1 hacia dashboard web en tiempo real.",
      "Proyectos con PIC18F57Q43 (multiplexación de display 7 segmentos) y plataforma comercial en Assembler (MPLAB X) para sensado de humedad en cultivos, validados con osciloscopio, multímetro, pinza amperimétrica y generador de señales.",
      "Placa Propietaria GRU (Sep 2026 – Presente): Coordinación del desarrollo en Fusion 360 / Eagle basada en Teensy 4.1 para la Liga Nacional de Robótica, reduciendo el costo unitario de +S/ 300 a USD $10 (>85% de ahorro)."
    ]
  }
];

const grid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalMainImg = document.getElementById("modalMainImg");
const modalThumbs = document.getElementById("modalThumbs");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalTags = document.getElementById("modalTags");
const modalDetails = document.getElementById("modalDetails");

function renderProjects(filter = "all") {
  grid.innerHTML = "";
  const list = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.categories.includes(filter));

  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-thumb">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
        <span class="project-date">${p.date}</span>
        <span class="project-photo-count">${p.images.length} ${p.images.length === 1 ? "foto" : "fotos"}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tags">
          ${p.tags.slice(0, 5).map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <div class="project-footer">
          <span>Ver galería y detalles técnicos</span>
          <span>&rarr;</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openModal(p));
    grid.appendChild(card);
  });
}

function openModal(project) {
  modalTitle.textContent = project.title;
  modalDate.textContent = project.date;
  modalMainImg.src = project.images[0];
  modalMainImg.alt = project.title;

  modalThumbs.innerHTML = "";
  project.images.forEach((src, idx) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${project.title} ${idx + 1}`;
    if (idx === 0) img.classList.add("active");
    img.addEventListener("click", () => {
      modalMainImg.src = src;
      modalThumbs.querySelectorAll("img").forEach((el) => el.classList.remove("active"));
      img.classList.add("active");
    });
    modalThumbs.appendChild(img);
  });

  modalTags.innerHTML = project.tags.map((t) => `<span class="tag">${t}</span>`).join("");
  modalDetails.innerHTML = project.details.map((d) => `<li>${d}</li>`).join("");

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

renderProjects("all");

// ==========================================
// HERO INTERACTIVE SLIDESHOW
// ==========================================
const HERO_SLIDES = [
  {
    img: "assets/img/conida_expo.jpg",
    title: "Expositor Técnico STEM — CONIDA",
    sub: "Agencia Espacial del Perú • Brazo SCARA (Mar 2026)",
    tag: "STEM"
  },
  {
    img: "assets/img/coneimera_team.jpg",
    title: "CONEIMERA Trujillo 2025 — Steel Royal UPC",
    sub: "Ponente de Paper, Póster y Directiva • Embajador 2027",
    tag: "CONGRESO"
  },
  {
    img: "assets/img/unac_expo.jpg",
    title: "Ponente en HGR Fest — UNAC & FabLab UPC",
    sub: "Robot Hexápodo 18-DOF • Grupo de Robótica UPC (+40)",
    tag: "PONENCIA"
  },
  {
    img: "assets/img/dashboard_bomberos.jpg",
    title: "Telemetría Wearable para Bomberos (ESP32)",
    sub: "Fusión Sensorial MAX30102 + MPU6050 + GPS en Tiempo Real",
    tag: "IOT / DATOS"
  },
  {
    img: "assets/img/dashboard_pic_glcd.jpg",
    title: "Vista Dual GLCD KS0108 + Telemetría Web",
    sub: "PIC18F47Q10 @ 32 MHz • DS18B20 12-bit • UART/JSON",
    tag: "EMBEBIDOS"
  }
];

let heroIdx = 0;
let heroTimer = null;
const heroImg = document.getElementById("heroSlideImg");
const heroTitle = document.getElementById("heroSlideTitle");
const heroSub = document.getElementById("heroSlideSub");
const heroTag = document.getElementById("heroSlideTag");
const heroDots = document.getElementById("heroDots");
const heroFrame = document.getElementById("heroSlideshow");

function showHeroSlide(index) {
  heroIdx = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[heroIdx];
  heroImg.style.opacity = "0.25";
  setTimeout(() => {
    heroImg.src = s.img;
    heroImg.alt = s.title;
    heroTitle.textContent = s.title;
    heroSub.textContent = s.sub;
    heroTag.textContent = s.tag;
    heroImg.style.opacity = "1";
  }, 160);
  heroDots.querySelectorAll(".slide-dot").forEach((d, i) => {
    d.classList.toggle("active", i === heroIdx);
  });
}

if (heroDots && heroImg) {
  HERO_SLIDES.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slide-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Diapositiva ${i + 1}`);
    dot.addEventListener("click", () => {
      showHeroSlide(i);
      resetHeroTimer();
    });
    heroDots.appendChild(dot);
  });

  document.getElementById("heroPrev").addEventListener("click", () => {
    showHeroSlide(heroIdx - 1);
    resetHeroTimer();
  });
  document.getElementById("heroNext").addEventListener("click", () => {
    showHeroSlide(heroIdx + 1);
    resetHeroTimer();
  });

  function startHeroTimer() {
    heroTimer = setInterval(() => showHeroSlide(heroIdx + 1), 4200);
  }
  function resetHeroTimer() {
    clearInterval(heroTimer);
    startHeroTimer();
  }

  heroFrame.addEventListener("mouseenter", () => clearInterval(heroTimer));
  heroFrame.addEventListener("mouseleave", startHeroTimer);
  startHeroTimer();
}
