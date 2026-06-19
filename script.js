/* ======================================================
   DATA: SOLUTIONS
   ====================================================== */
const solutions = {
  lemon: {
    name: "Lemon juice",
    ph: 2,
    category: "acid",
    liquidColor: "#fbe98a",
    icon: drawLemonIcon
  },
  vinegar: {
    name: "Vinegar",
    ph: 3,
    category: "acid",
    liquidColor: "#f3f0d8",
    icon: drawVinegarIcon
  },
  water: {
    name: "Water",
    ph: 7,
    category: "neutral",
    liquidColor: "#dceefb",
    icon: drawWaterIcon
  },
  bakingsoda: {
    name: "Baking soda solution",
    ph: 9,
    category: "base",
    liquidColor: "#f5f4ee",
    icon: drawBakingSodaIcon
  },
  soap: {
    name: "Soap solution",
    ph: 11,
    category: "base",
    liquidColor: "#e7f3ee",
    icon: drawSoapIcon
  }
};

const solutionOrder = ["lemon", "vinegar", "water", "bakingsoda", "soap"];

/* ======================================================
   DATA: INDICATORS
   Each indicator defines a result per solution category
   (acid / neutral / base), used to recolour the beaker
   and write the verdict.
   ====================================================== */
const indicators = {
  cabbage: {
    name: "Red cabbage extract",
    type: "visual",
    icon: drawCabbageIcon,
    desc: "Anthocyanin pigment shifts across the whole pH range.",
    results: {
      acid:    { color: "#d6403c", label: "Red",            verdict: "turns the solution red — confirms an acid" },
      neutral: { color: "#7a4f9e", label: "Purple",         verdict: "turns the solution purple — confirms neutral" },
      base:    { color: "#7fae3a", label: "Green / yellow", verdict: "turns the solution green-yellow — confirms a base" }
    }
  },
  turmeric: {
    name: "Turmeric extract",
    type: "visual",
    icon: drawTurmericIcon,
    desc: "Curcumin pigment stays yellow until it meets a base.",
    results: {
      acid:    { color: "#f4c430", label: "Yellow",          verdict: "stays yellow — no reaction, indicates an acid" },
      neutral: { color: "#f6c536", label: "Yellow",          verdict: "stays yellow — no reaction, indicates neutral" },
      base:    { color: "#8a3b1f", label: "Reddish-brown",   verdict: "turns reddish-brown — confirms a base" }
    }
  },
  chinarose: {
    name: "China rose (hibiscus) extract",
    type: "visual",
    icon: drawHibiscusIcon,
    desc: "Hibiscus petal extract swings from pink to green.",
    results: {
      acid:    { color: "#c4136b", label: "Dark pink", verdict: "turns dark pink / magenta — confirms an acid" },
      neutral: { color: "#a85a9a", label: "Pale pink", verdict: "stays a pale pink-mauve — indicates neutral" },
      base:    { color: "#3f7d3a", label: "Green",     verdict: "turns green — confirms a base" }
    }
  },
  onion: {
    name: "Onion extract",
    type: "olfactory",
    icon: drawOnionIcon,
    desc: "An olfactory (smell-based) indicator — no colour change.",
    results: {
      acid:    { color: "#eef0e6", label: "Smell present",     verdict: "the pungent onion smell remains strong — indicates an acid" },
      neutral: { color: "#eef0e6", label: "Smell present",     verdict: "the pungent onion smell remains noticeable — indicates neutral" },
      base:    { color: "#eef0e6", label: "Smell disappears",  verdict: "the pungent smell fades away — confirms a base" }
    }
  },
  beetroot: {
    name: "Beetroot extract",
    type: "visual",
    icon: drawBeetrootIcon,
    desc: "Betalain pigments fade from pink to pale yellow-brown in base.",
    results: {
      acid:    { color: "#d6336c", label: "Bright pink-red",   verdict: "stays a bright pink-red — indicates an acid" },
      neutral: { color: "#c2487a", label: "Pink-red",          verdict: "stays pink-red — indicates neutral" },
      base:    { color: "#c9a23a", label: "Pale yellow-brown", verdict: "fades to pale yellow-brown — confirms a base" }
    }
  },
  grapejuice: {
    name: "Grape juice extract",
    type: "visual",
    icon: drawGrapeIcon,
    desc: "Anthocyanins shift grape juice from red to blue-green.",
    results: {
      acid:    { color: "#9c2a4e", label: "Pinkish-red", verdict: "turns pinkish-red — confirms an acid" },
      neutral: { color: "#5b3a78", label: "Purple",      verdict: "stays purple — indicates neutral" },
      base:    { color: "#3f5a52", label: "Blue-green",  verdict: "turns dull blue-green — confirms a base" }
    }
  }
};

const indicatorOrder = ["cabbage", "turmeric", "chinarose", "onion", "beetroot", "grapejuice"];

/* ======================================================
   STATE
   ====================================================== */
let currentSolution = null;
let currentResultColor = null; // colour currently shown in the beaker

/* ======================================================
   ICONS — SOLUTIONS
   ====================================================== */
function drawLemonIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lemon juice">
    <ellipse cx="20" cy="22" rx="15" ry="12" fill="#f4d23a"/>
    <ellipse cx="20" cy="22" rx="9" ry="7" fill="#fdf0a0"/>
    <path d="M11 22 L29 22 M20 13 L20 31" stroke="#f4d23a" stroke-width="1.5" opacity="0.6"/>
    <path d="M8 13 C10 9 14 8 17 9" stroke="#7fae3a" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function drawVinegarIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vinegar">
    <path d="M14 6 H26 V12 L30 18 V34 H10 V18 L14 12 Z" fill="#f3f0d8" stroke="#c9c4a8" stroke-width="1.5"/>
    <rect x="14" y="5" width="12" height="3" rx="1" fill="#8a8267"/>
    <path d="M11 24 H29 V32 H11 Z" fill="#eae5c4" opacity="0.7"/>
  </svg>`;
}

function drawWaterIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Water">
    <path d="M20 6 C26 16 31 22 31 28 A11 11 0 0 1 9 28 C9 22 14 16 20 6 Z" fill="#bfe0f5" stroke="#8fb9d6" stroke-width="1.5"/>
    <ellipse cx="17" cy="26" rx="4" ry="6" fill="#e3f3fb" opacity="0.8"/>
  </svg>`;
}

function drawBakingSodaIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Baking soda solution">
    <path d="M10 12 H30 L27 34 H13 Z" fill="#f5f4ee" stroke="#cfcabb" stroke-width="1.5"/>
    <rect x="9" y="8" width="22" height="5" rx="1.5" fill="#7f93a8"/>
    <circle cx="17" cy="20" r="1.6" fill="#cfcabb"/>
    <circle cx="22" cy="24" r="1.6" fill="#cfcabb"/>
    <circle cx="19" cy="28" r="1.6" fill="#cfcabb"/>
  </svg>`;
}

function drawSoapIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soap solution">
    <rect x="9" y="14" width="22" height="18" rx="3" fill="#e7f3ee" stroke="#bcd9cc" stroke-width="1.5"/>
    <circle cx="16" cy="11" r="3.5" fill="#cfe9de" opacity="0.8"/>
    <circle cx="24" cy="9" r="2.5" fill="#cfe9de" opacity="0.8"/>
    <circle cx="22" cy="14" r="2" fill="#cfe9de" opacity="0.8"/>
  </svg>`;
}

/* ======================================================
   ICONS — INDICATOR DROPPERS
   ====================================================== */
function dropperShape(liquidColor){
  return `
    <path d="M16 2 H24 V8 H16 Z" fill="#8a8267"/>
    <path d="M14 8 H26 V12 C26 14 24 16 24 18 V32 C24 36 16 36 16 32 V18 C16 16 14 14 14 12 Z"
      fill="#eef3f0" fill-opacity="0.5" stroke="#9aa6a0" stroke-width="1.5"/>
    <path d="M16 18 C16 16 14 14 14 12 H26 C26 14 24 16 24 18 V32 C24 35 16 35 16 32 Z" fill="${liquidColor}"/>
  `;
}

function drawCabbageIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Red cabbage dropper">${dropperShape("#7a4f9e")}</svg>`;
}
function drawTurmericIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Turmeric dropper">${dropperShape("#f4c430")}</svg>`;
}
function drawHibiscusIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="China rose dropper">${dropperShape("#c4136b")}</svg>`;
}
function drawOnionIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Onion dropper">${dropperShape("#eef0e6")}</svg>`;
}
function drawBeetrootIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beetroot dropper">${dropperShape("#c2487a")}</svg>`;
}
function drawGrapeIcon(){
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grape juice dropper">${dropperShape("#5b3a78")}</svg>`;
}

/* ======================================================
   BEAKER SVG
   ====================================================== */
function beakerSVG(liquidColor, fillLevel, hasIndicator, indicatorType){
  const fill = fillLevel !== undefined ? fillLevel : 65;
  // beaker body: y from 30 (top) to 170 (bottom), width 100 to 180
  const top = 30, bottom = 170, leftX = 30, rightX = 130;
  const liquidTop = bottom - (fill / 100) * (bottom - top);

  let noseMark = "";
  if (hasIndicator && indicatorType === "olfactory"){
    noseMark = `
      <g transform="translate(80,55)">
        <path d="M0 -14 C-6 -14 -8 -6 -8 0 C-8 6 -6 12 -11 14 C-13 15 -13 18 -10 19 C-6 20.5 -3 19 0 17 C3 19 6 20.5 10 19 C13 18 13 15 11 14 C6 12 8 6 8 0 C8 -6 6 -14 0 -14 Z"
          fill="none" stroke="#c08a2e" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="-4" cy="22" r="1.6" fill="#c08a2e"/>
        <circle cx="4" cy="22" r="1.6" fill="#c08a2e"/>
      </g>
    `;
  }

  return `
  <svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beaker of solution">
    <defs>
      <clipPath id="beakerClip">
        <path d="M${leftX} ${top} L${rightX} ${top} L${rightX-6} ${bottom} A6 6 0 0 1 ${rightX-12} ${bottom+6} L${leftX+12} ${bottom+6} A6 6 0 0 1 ${leftX+6} ${bottom} Z"/>
      </clipPath>
    </defs>
    <!-- glass body -->
    <path d="M${leftX} ${top} L${rightX} ${top} L${rightX-6} ${bottom} A6 6 0 0 1 ${rightX-12} ${bottom+6} L${leftX+12} ${bottom+6} A6 6 0 0 1 ${leftX+6} ${bottom} Z"
      fill="#eef3f0" fill-opacity="0.30" stroke="#9aa6a0" stroke-width="3"/>
    <!-- liquid -->
    <rect class="liquid" x="${leftX}" y="${liquidTop}" width="${rightX-leftX}" height="${bottom-top+10}"
      fill="${liquidColor}" clip-path="url(#beakerClip)"/>
    <!-- liquid surface highlight -->
    <ellipse cx="80" cy="${liquidTop}" rx="46" ry="3" fill="#ffffff" fill-opacity="0.35"/>
    <!-- measurement marks -->
    <line x1="${rightX-2}" y1="60" x2="${rightX-12}" y2="60" stroke="#9aa6a0" stroke-width="1.5"/>
    <line x1="${rightX-2}" y1="90" x2="${rightX-12}" y2="90" stroke="#9aa6a0" stroke-width="1.5"/>
    <line x1="${rightX-2}" y1="120" x2="${rightX-12}" y2="120" stroke="#9aa6a0" stroke-width="1.5"/>
    <!-- spout -->
    <path d="M${leftX-4} ${top} L${leftX+6} ${top-6} L${leftX+16} ${top}" fill="none" stroke="#9aa6a0" stroke-width="3"/>
    <!-- glass shine -->
    <path d="M${leftX+10} ${top+8} L${leftX+10} ${bottom-10}" stroke="#ffffff" stroke-width="3" stroke-opacity="0.4" stroke-linecap="round"/>
    ${noseMark}
  </svg>`;
}

/* ======================================================
   RENDER: SOLUTION LIST
   ====================================================== */
const solutionList = document.getElementById("solutionList");
solutionOrder.forEach(key => {
  const sol = solutions[key];
  const card = document.createElement("button");
  card.className = "solution-card";
  card.dataset.key = key;
  card.innerHTML = `
    <span class="sol-icon">${sol.icon()}</span>
    <span class="sol-text">
      <span class="sol-name">${sol.name}</span>
      <span class="sol-ph">pH ${sol.ph}</span>
    </span>
    <span class="sol-tag ${sol.category}">${sol.category}</span>
  `;
  card.addEventListener("click", () => selectSolution(key));
  solutionList.appendChild(card);
});

/* ======================================================
   RENDER: DROPPER LIST (draggable)
   ====================================================== */
const dropperList = document.getElementById("dropperList");
indicatorOrder.forEach(key => {
  const ind = indicators[key];
  const card = document.createElement("div");
  card.className = "dropper-card";
  card.draggable = true;
  card.dataset.key = key;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${ind.name} dropper — drag onto beaker or press Enter to apply`);
  card.innerHTML = `
    ${ind.icon()}
    <span class="drop-text">
      <span class="drop-name">${ind.name}</span>
      <span class="drop-type">${ind.type === "olfactory" ? "Smell-based indicator" : ind.desc}</span>
    </span>
  `;

  // Desktop drag events
  card.addEventListener("dragstart", e => {
    card.classList.add("dragging");
    e.dataTransfer.setData("text/plain", key);
    e.dataTransfer.effectAllowed = "copy";
  });
  card.addEventListener("dragend", () => card.classList.remove("dragging"));

  // Keyboard / click fallback — accessible alternative to dragging
  card.addEventListener("click", () => applyIndicator(key));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " "){
      e.preventDefault();
      applyIndicator(key);
    }
  });

  // Touch support (simple tap-to-apply + visual drag ghost)
  setupTouchDrag(card, key);

  dropperList.appendChild(card);
});

/* ======================================================
   TOUCH DRAG SUPPORT
   ====================================================== */
function setupTouchDrag(card, key){
  let ghost = null;
  let startX = 0, startY = 0, moved = false;

  card.addEventListener("touchstart", e => {
    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    moved = false;
  }, { passive: true });

  card.addEventListener("touchmove", e => {
    const t = e.touches[0];
    if (Math.abs(t.clientX - startX) > 6 || Math.abs(t.clientY - startY) > 6) moved = true;

    if (!ghost){
      ghost = document.createElement("div");
      ghost.className = "drag-ghost";
      ghost.innerHTML = indicators[key].icon();
      document.body.appendChild(ghost);
    }
    ghost.style.left = t.clientX + "px";
    ghost.style.top = t.clientY + "px";

    const beakerZone = document.getElementById("beakerZone");
    const rect = beakerZone.getBoundingClientRect();
    const over = t.clientX >= rect.left && t.clientX <= rect.right && t.clientY >= rect.top && t.clientY <= rect.bottom;
    beakerZone.classList.toggle("drag-over", over);
  }, { passive: true });

  card.addEventListener("touchend", e => {
    if (ghost){ ghost.remove(); ghost = null; }
    const beakerZone = document.getElementById("beakerZone");
    beakerZone.classList.remove("drag-over");

    const t = e.changedTouches[0];
    const rect = beakerZone.getBoundingClientRect();
    const over = t.clientX >= rect.left && t.clientX <= rect.right && t.clientY >= rect.top && t.clientY <= rect.bottom;

    if (over && moved){
      applyIndicator(key);
    }
  });
}

/* ======================================================
   DROP ZONE
   ====================================================== */
const beakerZone = document.getElementById("beakerZone");

beakerZone.addEventListener("dragover", e => {
  e.preventDefault();
  beakerZone.classList.add("drag-over");
});

beakerZone.addEventListener("dragleave", () => {
  beakerZone.classList.remove("drag-over");
});

beakerZone.addEventListener("drop", e => {
  e.preventDefault();
  beakerZone.classList.remove("drag-over");
  const key = e.dataTransfer.getData("text/plain");
  if (key) applyIndicator(key);
});

/* ======================================================
   SELECT A SOLUTION
   ====================================================== */
const beakerHint = document.getElementById("beakerHint");

function selectSolution(key){
  currentSolution = key;
  currentResultColor = solutions[key].liquidColor;

  document.querySelectorAll(".solution-card").forEach(c => {
    c.classList.toggle("active", c.dataset.key === key);
  });

  beakerHint.textContent = `${solutions[key].name} is in the beaker (pH ${solutions[key].ph}). Now drag an indicator onto it.`;
  renderBeaker(false);
  resetResult();
}

/* ======================================================
   APPLY AN INDICATOR
   ====================================================== */
function applyIndicator(indKey){
  if (!currentSolution){
    flashHint("Pick a solution first, then add an indicator.");
    shakeBeaker();
    return;
  }

  const sol = solutions[currentSolution];
  const ind = indicators[indKey];
  const result = ind.results[sol.category];

  if (ind.type === "olfactory"){
    currentResultColor = sol.liquidColor; // colour unchanged
  } else {
    currentResultColor = result.color;
  }

  renderBeaker(true, ind.type === "olfactory");
  pulseDrop();

  renderResult(sol, ind, result);
}

/* ======================================================
   RENDER BEAKER
   ====================================================== */
const beakerWrap = document.getElementById("beakerWrap");

function renderBeaker(hasIndicator, isOlfactory){
  const color = currentResultColor || "#eef3f0";
  beakerWrap.innerHTML = beakerSVG(color, 65, hasIndicator, isOlfactory ? "olfactory" : "visual");
}

function pulseDrop(){
  const pulse = document.getElementById("dropPulse");
  pulse.classList.remove("active");
  // restart animation
  void pulse.offsetWidth;
  pulse.classList.add("active");
}

function shakeBeaker(){
  beakerZone.classList.remove("shake");
  void beakerZone.offsetWidth;
  beakerZone.classList.add("shake");
}

/* ======================================================
   RENDER RESULT
   ====================================================== */
const resultCard = document.getElementById("resultCard");

function renderResult(sol, ind, result){
  resultCard.classList.remove("empty");

  if (ind.type === "olfactory"){
    resultCard.innerHTML = `
      <div class="result-row">
        <span class="result-swatch" style="background:#eef0e6"></span>
        <span><strong>${ind.name}</strong> added to <strong>${sol.name}</strong> (pH ${sol.ph}): ${result.verdict}.</span>
      </div>
    `;
  } else {
    resultCard.innerHTML = `
      <div class="result-row">
        <span class="result-swatch" style="background:${result.color}"></span>
        <span><strong>${ind.name}</strong> added to <strong>${sol.name}</strong> (pH ${sol.ph}) ${result.verdict}.
        The solution turns <strong>${result.label.toLowerCase()}</strong>, showing this is <strong>${categoryWord(sol.category)}</strong>.</span>
      </div>
    `;
  }
}

function categoryWord(cat){
  if (cat === "acid") return "an acidic solution";
  if (cat === "base") return "a basic (alkaline) solution";
  return "a neutral solution";
}

function resetResult(){
  resultCard.classList.add("empty");
  resultCard.innerHTML = `<p class="result-placeholder">No test run yet. Drag an indicator onto the beaker to begin.</p>`;
}

function flashHint(text){
  const old = beakerHint.textContent;
  beakerHint.textContent = text;
  beakerHint.style.color = "#a32d2d";
  setTimeout(() => {
    beakerHint.textContent = old;
    beakerHint.style.color = "";
  }, 1600);
}

/* ======================================================
   RESET BUTTON
   ====================================================== */
document.getElementById("resetBtn").addEventListener("click", () => {
  currentSolution = null;
  currentResultColor = null;
  document.querySelectorAll(".solution-card").forEach(c => c.classList.remove("active"));
  beakerHint.textContent = "Choose a solution, then drag a dropper here.";
  beakerWrap.innerHTML = "";
  resetResult();
});

/* ======================================================
   REFERENCE TABLE
   ====================================================== */
const refBody = document.getElementById("refTableBody");
indicatorOrder.forEach(key => {
  const ind = indicators[key];
  const tr = document.createElement("tr");
  let rowHTML = `<td><strong>${ind.name}</strong></td>`;
  solutionOrder.forEach(solKey => {
    const sol = solutions[solKey];
    const result = ind.results[sol.category];
    if (ind.type === "olfactory"){
      rowHTML += `<td><span class="color-chip" style="background:#eef0e6"></span>${result.label}</td>`;
    } else {
      rowHTML += `<td><span class="color-chip" style="background:${result.color}"></span>${result.label}</td>`;
    }
  });
  tr.innerHTML = rowHTML;
  refBody.appendChild(tr);
});

/* ======================================================
   INITIAL RENDER
   ====================================================== */
beakerWrap.innerHTML = "";
