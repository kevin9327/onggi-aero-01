(function () {
  "use strict";

  // 1. Optional YouTube Film Injection when data-yt-id is populated
  const stage = document.getElementById("film-stage");
  const ytId = stage ? (stage.dataset.ytId || "").trim() : "";
  if (stage && ytId) {
    stage.innerHTML =
      '<iframe src="https://www.youtube.com/embed/' +
      encodeURIComponent(ytId) +
      '?rel=0&modestbranding=1" title="ONGGI-AERO 01 Design Film" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  }

  // 2. Generative Kiln Lineage Scrubber
  const GEN_DATA = {
    gen01: {
      title: "Gen 01: Heritage Cylindrical Benchmark",
      desc: "Classical smooth-walled onggi cylinder fired cleanly with predictable capillary draw, yet lacks boundary-layer roughness to accelerate quiet downward gravity cascade across wide studio desks.",
      area: "1.00 × Baseline",
      stress: "0.22 (Safe Margins)",
      yield: "99.1% Uniform",
      plume: "Minimal Boundary Flow",
      img: "plates/p_03.webp",
      fig: "PLATE 03 — HERITAGE CYLINDER BASELINE (LEFT)",
      spec: "UNGLAZED SMOOTH TAETO CLAY"
    },
    gen05: {
      title: "Gen 05: Unconstrained CFD Kiln Rupture",
      desc: "Naively optimizing airflow alone generated thin radial blades that tore violently along differential shrinkage vectors during vitrification above 1,100°C—proving geometry cannot ignore thermodynamic clay stress.",
      area: "4.60 × (Unbuildable)",
      stress: "1.28 (Structural Fracture)",
      yield: "18.0% Cracked",
      plume: "Disrupted by Warping",
      img: "plates/p_03.webp",
      fig: "PLATE 03 — GEN 05 KILN WARP STUDY (CENTER)",
      spec: "STRESS-FRACTURED @ 1,100°C"
    },
    gen12: {
      title: "Gen 12: Co-evolved for 13.2% Shrinkage Survival",
      desc: "Instead of freezing fluid dynamics before firing, AI surrogate optimization treated 1,180°C kiln shrinkage as an explicit structural constraint. Thirty-two downward-tapering helical micro-flutes balance capillary tension while expanding surface area to 3.8×.",
      area: "3.80 × Cylinder",
      stress: "0.41 (Pass < 0.65)",
      yield: "98.4% Uniform",
      plume: "Continuous Cascade",
      img: "plates/p_04.webp",
      fig: "PLATE 04 — PRECISION EXTRUSION OF 32 HELICAL FLUTES",
      spec: "1,180°C CO-EVOLVED GEOMETRY"
    }
  };

  const tabBtns = document.querySelectorAll(".tab-btn");
  const elTitle = document.getElementById("lin-title");
  const elDesc = document.getElementById("lin-desc");
  const elArea = document.getElementById("lin-area");
  const elStress = document.getElementById("lin-stress");
  const elYield = document.getElementById("lin-yield");
  const elPlume = document.getElementById("lin-plume");
  const elImg = document.getElementById("lin-img");
  const elFig = document.getElementById("lin-fig");
  const elSpec = document.getElementById("lin-spec");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.gen;
      const d = GEN_DATA[key];
      if (!d) return;
      tabBtns.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
      elTitle.textContent = d.title;
      elDesc.textContent = d.desc;
      elArea.textContent = d.area;
      elStress.textContent = d.stress;
      elYield.textContent = d.yield;
      elPlume.textContent = d.plume;
      elImg.src = d.img;
      elFig.textContent = d.fig;
      elSpec.textContent = d.spec;
    });
  });

  // 3. Interactive Changho Collar & Hygrochromic Physics Simulator
  const slTemp = document.getElementById("sl-temp");
  const slRh = document.getElementById("sl-rh");
  const slCollar = document.getElementById("sl-collar");
  const valTemp = document.getElementById("val-temp");
  const valRh = document.getElementById("val-rh");
  const valCollar = document.getElementById("val-collar");
  const outDt = document.getElementById("out-dt");
  const outFlux = document.getElementById("out-flux");
  const outDb = document.getElementById("out-db");
  const svgSlits = document.getElementById("svg-slits");
  const svgFlutes = document.getElementById("svg-flutes");
  const svgPlume = document.getElementById("svg-plume");
  const svgWater = document.getElementById("svg-water");
  const svgCaption = document.getElementById("svg-caption");
  const btnPour = document.getElementById("btn-pour");

  // Draw static 32-flute projection lines once
  for (let i = 0; i < 11; i++) {
    const xTop = 128 + i * 10.4;
    const xBot = 122 + i * 11.4;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", String(xTop));
    line.setAttribute("y1", "88");
    line.setAttribute("x2", String(xBot - 8));
    line.setAttribute("y2", "258");
    svgFlutes.appendChild(line);
  }

  function updateSimulation() {
    const temp = parseFloat(slTemp.value);
    const rh = parseFloat(slRh.value);
    const openPct = parseFloat(slCollar.value);

    valTemp.textContent = temp.toFixed(1) + " °C";
    valRh.textContent = rh.toFixed(0) + " %";
    valCollar.textContent = openPct.toFixed(0) + " % OPEN";

    // Wet-bulb depression approximation modulated by collar aperture
    const dryness = Math.max(0.05, (100 - rh) / 100);
    const thermalDrive = Math.max(0.4, (temp - 14) / 16);
    const collarFactor = 0.22 + 0.78 * (openPct / 100);
    const dt = 0.8 + 4.9 * dryness * thermalDrive * collarFactor;
    const flux = Math.round(18 + 78 * dryness * thermalDrive * collarFactor);
    const db = (4.8 + 1.8 * (openPct / 100)).toFixed(1);

    outDt.textContent = "−" + dt.toFixed(1) + " °C";
    outFlux.textContent = flux + " mL/h";
    outDb.textContent = "−" + db + " dB";

    // Hygrochromic clay darkening
    svgWater.setAttribute("opacity", (0.28 + 0.42 * dryness).toFixed(2));

    // Collar louver slit width reflects aperture
    svgSlits.innerHTML = "";
    const slitW = Math.max(0.5, 4.4 * (openPct / 100));
    for (let i = 0; i < 12; i++) {
      const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      r.setAttribute("x", String(120 + i * 10.6 - slitW / 2));
      r.setAttribute("y", "268");
      r.setAttribute("width", slitW.toFixed(1));
      r.setAttribute("height", "20");
      svgSlits.appendChild(r);
    }

    // Gravity cascade plume curves along left/right flanks
    svgPlume.innerHTML = "";
    const intensity = (openPct / 100) * dryness;
    svgPlume.setAttribute("opacity", Math.max(0.15, intensity).toFixed(2));
    [-1, 1].forEach((dir) => {
      for (let k = 0; k < 2; k++) {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const startX = dir < 0 ? 114 - k * 8 : 246 + k * 8;
        const ctrlX = startX + dir * (16 + 18 * intensity);
        const endX = startX + dir * (48 + 26 * intensity);
        const d = `M ${startX} 168 Q ${startX + dir * 2} 252 ${ctrlX} 288 Q ${ctrlX + dir * 12} 304 ${endX} 305`;
        p.setAttribute("d", d);
        svgPlume.appendChild(p);
      }
    });

    svgCaption.textContent =
      openPct < 10
        ? "COLLAR SEALED · ACOUSTIC CROWN ONLY · 0.0 WATTS"
        : `GRAVITY PLUME −${dt.toFixed(1)}°C · HYGROCHROMIC ACTIVE · 0.0 WATTS`;
  }

  [slTemp, slRh, slCollar].forEach((el) => el.addEventListener("input", updateSimulation));
  updateSimulation();

  // Subtle Web Audio harmonic stoneware pour cue on user click
  if (btnPour) {
    btnPour.addEventListener("click", () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(392, now);
        osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.55);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      } catch (_) {}
      slCollar.value = "90";
      updateSimulation();
    });
  }

  // 4. 12-Plate Archival Exhibition Grid + Lightbox
  const PLATES = [
    { src: "plates/p_01.webp", id: "PLATE 01", title: "Hero Architectural Silhouette", cap: "ONGGI-AERO 01 resting on Roman travertine marble in raking Seoul morning daylight." },
    { src: "plates/p_02.webp", id: "PLATE 02", title: "Macro Hygrochromic Capillary Shimmer", cap: "Micro-beads of moisture emerging naturally along dense dark iron-ash helical grooves." },
    { src: "plates/p_03.webp", id: "PLATE 03", title: "Kiln Shrinkage Lineage (Gen 01 / 05 / 12)", cap: "Comparison from classical cylinder through 1,100°C cracked failure to 32-flute convergence." },
    { src: "plates/p_04.webp", id: "PLATE 04", title: "Precision Brass Clay Extrusion", cap: "Robotic brass nozzle laying continuous dark iron-ash clay ribs directly onto plaster bat." },
    { src: "plates/p_05.webp", id: "PLATE 05", title: "Exploded Five-Part Modular Stack", cap: "Tool-free vertical hierarchy: cartridge, vitreous seal ring, EPDM gasket, bronze collar, plinth." },
    { src: "plates/p_06.webp", id: "PLATE 06", title: "EPDM Shadow Gap & Changho Louver Collar", cap: "1.5 mm black elastomer break isolating living stoneware from machined bronze." },
    { src: "plates/p_07.webp", id: "PLATE 07", title: "Morning 1.4 Liter Pour Ritual", cap: "Matte charcoal stoneware carafe refilling the beveled terracotta reservoir with zero wiring." },
    { src: "plates/p_08.webp", id: "PLATE 08", title: "Cold-Air Gravity Cascade Laboratory Study", cap: "Denser humidified micro-climate descending downward cleanly along helical flutes." },
    { src: "plates/p_09.webp", id: "PLATE 09", title: "Half-Section Dual-Chamber Cutaway", cap: "Internal glazed moisture barrier permanently keeping upper Helmholtz resonators dry." },
    { src: "plates/p_10.webp", id: "PLATE 10", title: "Sunlit Seoul Studio Desk Context", cap: "Integrated beside teacup and fountain pen in sealed high-density residential architecture." },
    { src: "plates/p_11.webp", id: "PLATE 11", title: "Twist-Off Boil-Cleanable Maintenance", cap: "Simple quarter-turn removal lifts the entire porous mineral-catching body for kitchen boiling." },
    { src: "plates/p_12.webp", id: "PLATE 12", title: "Computed Once. Zero Watts Forever.", cap: "Golden hour study honoring centuries of breathable Korean craft extended by simulation." }
  ];

  const grid = document.getElementById("plates-grid");
  const modal = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbCap = document.getElementById("lb-cap");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  let activeIdx = 0;

  function openPlate(idx) {
    activeIdx = (idx + PLATES.length) % PLATES.length;
    const p = PLATES[activeIdx];
    lbImg.src = p.src;
    lbImg.alt = p.title;
    lbTitle.textContent = p.id + " — " + p.title.toUpperCase();
    lbCap.textContent = p.cap;
    modal.classList.add("open");
  }

  PLATES.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "plate-card";
    card.tabIndex = 0;
    card.innerHTML =
      '<img src="' + p.src + '" alt="' + p.title + '" loading="lazy" />' +
      '<div class="plate-card-foot">' +
      '<span class="plate-id">' + p.id + '</span>' +
      '<span class="plate-title">' + p.title + '</span>' +
      '</div>';
    card.addEventListener("click", () => openPlate(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPlate(idx);
      }
    });
    grid.appendChild(card);
  });

  lbPrev.addEventListener("click", () => openPlate(activeIdx - 1));
  lbNext.addEventListener("click", () => openPlate(activeIdx + 1));
  lbClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") modal.classList.remove("open");
    if (e.key === "ArrowLeft") openPlate(activeIdx - 1);
    if (e.key === "ArrowRight") openPlate(activeIdx + 1);
  });
})();
