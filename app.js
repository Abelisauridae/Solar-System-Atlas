const data = window.SOLAR_SYSTEM_ATLAS_DATA;

const SUN_BODY = {
  id: "sun",
  name: "Sun",
  kind: "star",
  class_label: "G-type main-sequence star",
  zone: "center",
  primary: null,
  system: "Solar System",
  rings: false,
  moon_count: 9,
  tagline: "The star at the center of the solar system.",
  sort_order: -1,
  description:
    "The Sun is the central star of the solar system and contains the overwhelming majority of its mass.",
  discovery_date: null,
  discovery_location: null,
  discoverer: null,
  equatorial_radius_km: 696340,
  mean_radius_km: 696340,
  mass_10e24_kg: 1988500,
  density_g_cm3: 1.408,
  rotation_period_days: 25.0,
  orbital_period_years: null,
  visual_magnitude: null,
  geometric_albedo: null,
  gravity_m_s2: 274,
  escape_velocity_km_s: 617.7,
  measurement_tier: "summary reference",
  source_urls: ["https://science.nasa.gov/sun/"],
  summary:
    "The Sun is the central star of the solar system. This atlas uses it as the anchor of the overview scene and a reference point for the planetary systems around it.",
  search_blob:
    "sun solar system star solar center central star photosphere corona heliosphere",
};

const allBodies = [SUN_BODY, ...data.bodies];
const bodyById = new Map(allBodies.map((body) => [body.id, body]));

const state = {
  system: "overview",
  kind: "all",
  sort: "orbit",
  search: "",
  spaceScale: "readable",
  selectedId: data.metadata.default_selection_id,
  selectedStarSystemId: "alpha-centauri",
};

const SYSTEM_THEME = {
  Mercury: { base: "#6d6a66", accent: "#d8b37a", shadow: "#2c2726" },
  Venus: { base: "#d2b17d", accent: "#fff3cd", shadow: "#7e5634" },
  Earth: { base: "#2a74c2", accent: "#58d4f5", shadow: "#113057" },
  Mars: { base: "#b55334", accent: "#f1a870", shadow: "#4e221a" },
  Jupiter: { base: "#be8a5f", accent: "#f1d0a7", shadow: "#5f3d24" },
  Saturn: { base: "#ceb07d", accent: "#f8e7b8", shadow: "#755f38" },
  Uranus: { base: "#74cde4", accent: "#d2ffff", shadow: "#226474" },
  Neptune: { base: "#3f6fd6", accent: "#8ec4ff", shadow: "#12295d" },
  Pluto: { base: "#91756b", accent: "#dfc7b6", shadow: "#3e2d29" },
};

const BODY_VISUALS = {
  Sun: {
    base: "#f7ad36",
    accent: "#fff3ba",
    shadow: "#ba5d05",
    texture: "clouded",
  },
  Mercury: {
    base: "#8d8580",
    accent: "#d9d0c8",
    shadow: "#4e4845",
    texture: "cratered",
  },
  Venus: {
    base: "#d7b47f",
    accent: "#fff1cf",
    shadow: "#8f6843",
    texture: "clouded",
  },
  Earth: {
    base: "#2072c3",
    accent: "#70ddf8",
    shadow: "#15355d",
    texture: "clouded",
  },
  Moon: {
    base: "#a7a9ae",
    accent: "#e2e4e8",
    shadow: "#5c6169",
    texture: "cratered",
  },
  Mars: {
    base: "#b55a39",
    accent: "#e8b18b",
    shadow: "#58271e",
    texture: "cratered",
  },
  Phobos: {
    base: "#756760",
    accent: "#b4a39a",
    shadow: "#382f2b",
    texture: "cratered",
  },
  Deimos: {
    base: "#8b7c73",
    accent: "#cbbcb3",
    shadow: "#463a35",
    texture: "cratered",
  },
  Jupiter: {
    base: "#bf8a60",
    accent: "#f0d2ad",
    shadow: "#614024",
    texture: "banded",
  },
  Io: {
    base: "#dcb83f",
    accent: "#fff1a0",
    shadow: "#876c16",
    texture: "mottled",
  },
  Europa: {
    base: "#d7d1bf",
    accent: "#f7f4ea",
    shadow: "#8d8370",
    texture: "cratered",
  },
  Ganymede: {
    base: "#8e8778",
    accent: "#cac2b2",
    shadow: "#534d43",
    texture: "cratered",
  },
  Callisto: {
    base: "#6c5f53",
    accent: "#b49f90",
    shadow: "#332b25",
    texture: "cratered",
  },
  Saturn: {
    base: "#cdb07a",
    accent: "#f6e8bb",
    shadow: "#78623a",
    texture: "banded",
  },
  Titan: {
    base: "#bf8d43",
    accent: "#efc57c",
    shadow: "#69461f",
    texture: "clouded",
  },
  Enceladus: {
    base: "#dce6f3",
    accent: "#ffffff",
    shadow: "#8ea0b7",
    texture: "cratered",
  },
  Iapetus: {
    base: "#8a8377",
    accent: "#d3cdc2",
    shadow: "#47423a",
    texture: "cratered",
  },
  Uranus: {
    base: "#73cee3",
    accent: "#d4ffff",
    shadow: "#286878",
    texture: "banded",
  },
  Titania: {
    base: "#c0ccd7",
    accent: "#f0f6fa",
    shadow: "#6e7b87",
    texture: "cratered",
  },
  Oberon: {
    base: "#abb5bf",
    accent: "#e5ebef",
    shadow: "#606a73",
    texture: "cratered",
  },
  Neptune: {
    base: "#3f6ed6",
    accent: "#96c9ff",
    shadow: "#1a3063",
    texture: "banded",
  },
  Triton: {
    base: "#d0c8d0",
    accent: "#f1edf1",
    shadow: "#7f7380",
    texture: "cratered",
  },
  Pluto: {
    base: "#9f8779",
    accent: "#e2d0c3",
    shadow: "#50403a",
    texture: "cratered",
  },
  Charon: {
    base: "#a9a4a1",
    accent: "#e3dfdd",
    shadow: "#5f5957",
    texture: "cratered",
  },
};

const MOON_SYSTEM_VISUALS = {
  Earth: {
    base: "#a7a9ae",
    accent: "#e2e4e8",
    shadow: "#5c6169",
    texture: "cratered",
  },
  Mars: {
    base: "#88766d",
    accent: "#c7b5aa",
    shadow: "#473a35",
    texture: "cratered",
  },
  Jupiter: {
    base: "#9d8a74",
    accent: "#d9c6af",
    shadow: "#56483a",
    texture: "cratered",
  },
  Saturn: {
    base: "#b9b5ab",
    accent: "#ece8e0",
    shadow: "#6c675f",
    texture: "cratered",
  },
  Uranus: {
    base: "#b7c9d8",
    accent: "#eef6fb",
    shadow: "#698090",
    texture: "cratered",
  },
  Neptune: {
    base: "#97a7bb",
    accent: "#dde8f4",
    shadow: "#536272",
    texture: "cratered",
  },
  Pluto: {
    base: "#b6aca3",
    accent: "#ede4db",
    shadow: "#685f57",
    texture: "cratered",
  },
};

const KNOWN_STAR_SYSTEMS = [
  {
    id: "solar-system",
    name: "Solar System",
    distance: "0 light-years",
    type: "single-star system",
    note: "Our home system around the Sun and the main focus of this atlas.",
    caveat:
      "This roster lists the eight recognized planets around the Sun. Pluto remains part of the atlas elsewhere as a dwarf planet.",
    source_urls: ["https://science.nasa.gov/solar-system/"],
    planets: [
      { name: "Mercury", status: "recognized", detail: "Inner rocky planet" },
      { name: "Venus", status: "recognized", detail: "Inner rocky planet" },
      { name: "Earth", status: "recognized", detail: "Inner rocky planet" },
      { name: "Mars", status: "recognized", detail: "Inner rocky planet" },
      { name: "Jupiter", status: "recognized", detail: "Gas giant" },
      { name: "Saturn", status: "recognized", detail: "Gas giant" },
      { name: "Uranus", status: "recognized", detail: "Ice giant" },
      { name: "Neptune", status: "recognized", detail: "Ice giant" },
    ],
  },
  {
    id: "alpha-centauri",
    name: "Alpha Centauri",
    distance: "about 4.4 light-years",
    type: "triple-star system",
    note: "Nearest stellar neighbor, including Alpha Centauri A, Alpha Centauri B, and Proxima Centauri.",
    caveat:
      "In the NASA Exoplanet Archive overview checked on April 25, 2026, Proxima Cen c and alf Cen A b are candidates, while alf Cen B b is flagged there as a false positive.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/Alpha%20Centauri"],
    planets: [
      {
        name: "Proxima Cen b",
        status: "confirmed",
        detail: "Proxima Centauri / radial velocity / 2016",
      },
      {
        name: "Proxima Cen d",
        status: "confirmed",
        detail: "Proxima Centauri / radial velocity / 2025",
      },
      {
        name: "Proxima Cen c",
        status: "candidate",
        detail: "Proxima Centauri / radial velocity / 2020",
      },
      {
        name: "alf Cen A b",
        status: "candidate",
        detail: "Alpha Centauri A / imaging / 2021",
      },
    ],
  },
  {
    id: "barnards-star",
    name: "Barnard's Star",
    distance: "about 6.0 light-years",
    type: "red-dwarf system",
    note: "A faint nearby system famous for its exceptionally fast apparent motion across the sky.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/barnard%27s%20star"],
    planets: [
      { name: "Barnard b", status: "confirmed", detail: "Radial velocity / 2024" },
      { name: "Barnard c", status: "confirmed", detail: "Radial velocity / 2025" },
      { name: "Barnard d", status: "confirmed", detail: "Radial velocity / 2025" },
      { name: "Barnard e", status: "confirmed", detail: "Radial velocity / 2025" },
    ],
  },
  {
    id: "wolf-359",
    name: "Wolf 359",
    distance: "about 7.9 light-years",
    type: "red-dwarf system",
    note: "One of the Sun's closest stellar neighbors and a classic benchmark in nearby-star catalogs.",
    caveat:
      "No confirmed planets are surfaced for this system in the current atlas card set. This is a first-pass atlas note, not a permanent scientific claim.",
    source_urls: ["https://science.nasa.gov/exoplanets/"],
    planets: [],
  },
  {
    id: "sirius",
    name: "Sirius",
    distance: "about 8.6 light-years",
    type: "binary-star system",
    note: "The brightest star system in Earth's night sky, pairing Sirius A with white dwarf Sirius B.",
    caveat:
      "No confirmed planets are surfaced for this system in the current atlas card set. This is a first-pass atlas note, not a permanent scientific claim.",
    source_urls: ["https://science.nasa.gov/exoplanets/"],
    planets: [],
  },
  {
    id: "epsilon-eridani",
    name: "Epsilon Eridani",
    distance: "about 10.5 light-years",
    type: "young K-type system",
    note: "A nearby orange-dwarf system often discussed as a young analogue to our own.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/eps%20Eri"],
    planets: [
      {
        name: "eps Eri b",
        status: "confirmed",
        detail: "Radial velocity / 2000",
      },
    ],
  },
  {
    id: "61-cygni",
    name: "61 Cygni",
    distance: "about 11.4 light-years",
    type: "binary-star system",
    note: "A nearby pair of orange dwarfs well known for its high proper motion.",
    caveat:
      "No confirmed planets are surfaced for this system in the current atlas card set. This is a first-pass atlas note, not a permanent scientific claim.",
    source_urls: ["https://science.nasa.gov/exoplanets/"],
    planets: [],
  },
  {
    id: "procyon",
    name: "Procyon",
    distance: "about 11.5 light-years",
    type: "binary-star system",
    note: "A bright nearby pair consisting of Procyon A and its white dwarf companion Procyon B.",
    caveat:
      "No confirmed planets are surfaced for this system in the current atlas card set. This is a first-pass atlas note, not a permanent scientific claim.",
    source_urls: ["https://science.nasa.gov/exoplanets/"],
    planets: [],
  },
  {
    id: "epsilon-indi",
    name: "Epsilon Indi",
    distance: "about 11.8 light-years",
    type: "triple system",
    note: "Anchored by Epsilon Indi A, with the brown dwarf pair Epsilon Indi Ba and Bb farther out.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/eps%20Ind%20A"],
    planets: [
      {
        name: "eps Ind A b",
        status: "confirmed",
        detail: "Epsilon Indi A / radial velocity / 2019",
      },
    ],
  },
  {
    id: "tau-ceti",
    name: "Tau Ceti",
    distance: "about 11.9 light-years",
    type: "Sun-like G-type system",
    note: "Frequently used as a nearby comparison case in discussions of planetary systems around Sun-like stars.",
    caveat:
      "The NASA Exoplanet Archive overview checked on April 25, 2026 flags tau Cet g, h, and f as controversial, and tau Cet e as a false positive.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/tau%20Cet"],
    planets: [
      {
        name: "tau Cet g",
        status: "controversial",
        detail: "Radial velocity / 2017",
      },
      {
        name: "tau Cet h",
        status: "controversial",
        detail: "Radial velocity / 2017",
      },
      {
        name: "tau Cet f",
        status: "controversial",
        detail: "Radial velocity / 2017",
      },
    ],
  },
  {
    id: "trappist-1",
    name: "TRAPPIST-1",
    distance: "about 39.5 light-years",
    type: "ultracool dwarf system",
    note: "Notable for its compact family of seven known Earth-size planets.",
    source_urls: ["https://exoplanetarchive.ipac.caltech.edu/overview/TRAPPIST-1"],
    planets: [
      { name: "TRAPPIST-1 b", status: "confirmed", detail: "Transit / 2016" },
      { name: "TRAPPIST-1 c", status: "confirmed", detail: "Transit / 2016" },
      { name: "TRAPPIST-1 d", status: "confirmed", detail: "Transit / 2016" },
      { name: "TRAPPIST-1 e", status: "confirmed", detail: "Transit / 2017" },
      { name: "TRAPPIST-1 f", status: "confirmed", detail: "Transit / 2017" },
      { name: "TRAPPIST-1 g", status: "confirmed", detail: "Transit / 2017" },
      { name: "TRAPPIST-1 h", status: "confirmed", detail: "Transit / 2017" },
    ],
  },
];

const starSystemById = new Map(
  KNOWN_STAR_SYSTEMS.map((system) => [system.id, system])
);

const refs = {
  heroSummary: document.querySelector("#hero-summary"),
  heroNote: document.querySelector("#hero-note"),
  heroStats: document.querySelector("#hero-stats"),
  searchInput: document.querySelector("#search-input"),
  systemSelect: document.querySelector("#system-select"),
  kindSelect: document.querySelector("#kind-select"),
  sortSelect: document.querySelector("#sort-select"),
  resetButton: document.querySelector("#reset-button"),
  systemsList: document.querySelector("#systems-list"),
  resultsHeading: document.querySelector("#results-heading"),
  resultsCaption: document.querySelector("#results-caption"),
  spaceHeading: document.querySelector("#space-heading"),
  spaceCaption: document.querySelector("#space-caption"),
  spaceScaleSelect: document.querySelector("#space-scale-select"),
  spaceFocusButton: document.querySelector("#space-focus-button"),
  spaceResetCameraButton: document.querySelector("#space-reset-camera-button"),
  spaceStage: document.querySelector("#space-stage"),
  spaceCanvas: document.querySelector("#space-canvas"),
  resultsContent: document.querySelector("#results-content"),
  detailHeading: document.querySelector("#detail-heading"),
  detailContent: document.querySelector("#detail-content"),
  sourcesPanel: document.querySelector("#sources-panel"),
};

const spaceState = {
  ctx: null,
  width: 0,
  height: 0,
  dpr: window.devicePixelRatio || 1,
  yaw: 0.88,
  pitch: 0.52,
  distance: 900,
  dragging: false,
  pointerMoved: false,
  lastPointerX: 0,
  lastPointerY: 0,
  lastViewKey: "",
  hitBodies: [],
  hoverId: null,
};

init();

function init() {
  populateControls();
  attachEvents();
  setupSpaceScene();
  renderHero();
  renderSources();
  ensureSelectedBody();
  render();
}

function populateControls() {
  refs.systemSelect.innerHTML = [
    `<option value="overview">Overview</option>`,
    ...data.systems.map(
      (system) => `<option value="${system.name}">${system.name} system</option>`
    ),
  ].join("");

  refs.kindSelect.innerHTML = [
    ["all", "All bodies"],
    ["primary", "Primary worlds"],
    ["moon", "Moons only"],
    ["major", "Major moons"],
    ["measured", "Measured moons"],
    ["discovery", "Discovery-only moons"],
  ]
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");

  refs.sortSelect.innerHTML = [
    ["orbit", "Orbit order"],
    ["radius", "Largest first"],
    ["discovery", "Newest discoveries"],
    ["name", "Name A-Z"],
  ]
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");

  refs.systemSelect.value = state.system;
  refs.kindSelect.value = state.kind;
  refs.sortSelect.value = state.sort;
  refs.spaceScaleSelect.value = state.spaceScale;
}

function attachEvents() {
  refs.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    render();
  });

  refs.systemSelect.addEventListener("change", (event) => {
    state.system = event.target.value;
    render();
  });

  refs.kindSelect.addEventListener("change", (event) => {
    state.kind = event.target.value;
    render();
  });

  refs.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });

  refs.spaceScaleSelect.addEventListener("change", (event) => {
    state.spaceScale = event.target.value;
    syncSpaceCamera(true);
    render();
  });

  refs.spaceFocusButton.addEventListener("click", () => {
    const selected = bodyById.get(state.selectedId);
    if (!selected) {
      return;
    }
    if (selected.id === "sun") {
      state.system = "overview";
      refs.systemSelect.value = state.system;
      syncSpaceCamera(true);
      render();
      return;
    }
    const targetSystem = selected.primary ? selected.system : selected.name;
    if (targetSystem && targetSystem !== state.system) {
      state.system = targetSystem;
      refs.systemSelect.value = state.system;
      syncSpaceCamera(true);
      render();
      return;
    }
    state.selectedId = selected.primary ? selected.id : slugify(selected.name);
    render();
  });

  refs.spaceResetCameraButton.addEventListener("click", () => {
    syncSpaceCamera(true);
    render();
  });

  refs.resetButton.addEventListener("click", () => {
    state.system = "overview";
    state.kind = "all";
    state.sort = "orbit";
    state.search = "";
    state.spaceScale = "readable";
    refs.searchInput.value = "";
    refs.systemSelect.value = state.system;
    refs.kindSelect.value = state.kind;
    refs.sortSelect.value = state.sort;
    refs.spaceScaleSelect.value = state.spaceScale;
    syncSpaceCamera(true);
    render();
  });
}

function render() {
  ensureSelectedBody();
  refs.systemSelect.value = state.system;
  refs.kindSelect.value = state.kind;
  refs.sortSelect.value = state.sort;
  refs.spaceScaleSelect.value = state.spaceScale;
  renderSystemsRail();
  renderSpacePanel();
  renderResults();
  renderDetail();
}

function renderHero() {
  const stats = data.metadata.statistics;
  refs.heroSummary.textContent =
    "Official first-pass atlas of the solar system's primary worlds and moons, built from JPL and USGS tables. Every body gets a procedural portrait now, and the structure is ready for later official image and basemap backfills.";

  refs.heroNote.innerHTML = data.metadata.notes
    .map((note) => `<span>${escapeHtml(note)}</span>`)
    .join("");

  refs.heroStats.innerHTML = [
    makeStatChip(stats.total_body_count, "Total bodies in this build"),
    makeStatChip(stats.moon_count, "Moons, including Earth's Moon"),
    makeStatChip(stats.named_moon_count, "Named moons in the current roster"),
    makeStatChip(stats.measured_moon_count, "Moons with JPL physical rows"),
  ].join("");
}

function makeStatChip(value, label) {
  return `<div class="stat-chip"><strong>${formatInteger(value)}</strong><span>${escapeHtml(
    label
  )}</span></div>`;
}

function renderSpacePanel() {
  syncSpaceCamera(false);
  if (state.system === "overview") {
    refs.spaceHeading.textContent = "Solar system space";
    refs.spaceCaption.textContent =
      "Compressed orbital overview of the Sun, the eight planets, and Pluto. The scene is intentionally readable rather than true-to-scale, so distant worlds are brought much closer together than they are in reality.";
    refs.spaceFocusButton.textContent =
      state.selectedId === "sun" ? "Reset to solar overview" : "Open selected system";
    refs.spaceFocusButton.disabled = !bodyById.has(state.selectedId);
    return;
  }

  const system = data.systems.find((item) => item.name === state.system);
  const selected = bodyById.get(state.selectedId);
  const bodyCount = 1 + system.moon_count;
  refs.spaceHeading.textContent = `${system.name} in 3D`;
  refs.spaceCaption.textContent = `${bodyCount} bodies are rendered in this system view. Distances are compressed, small moons are enlarged, and only the clearest orbit paths are drawn when a system becomes very crowded.`;
  refs.spaceFocusButton.textContent = "Open selected system";
  refs.spaceFocusButton.disabled = !selected;
}

function renderSystemsRail() {
  refs.systemsList.innerHTML = [
    makeSystemButton({
      name: "overview",
      label: "Overview",
      caption: `${data.metadata.statistics.total_body_count} bodies across ${data.systems.length} primary systems.`,
      active: state.system === "overview",
    }),
    ...data.systems.map((system) =>
      makeSystemButton({
        name: system.name,
        label: system.name,
        caption: `${system.moon_count} moons, ${system.measured_moon_count} measured`,
        active: state.system === system.name,
      })
    ),
  ].join("");

  refs.systemsList.querySelectorAll(".system-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.system = button.dataset.system;
      refs.systemSelect.value = state.system;
      render();
    });
  });
}

function makeSystemButton({ name, label, caption, active }) {
  return `
    <button class="system-button ${active ? "active" : ""}" type="button" data-system="${name}">
      <strong>${escapeHtml(label)}</strong>
      <span>${escapeHtml(caption)}</span>
    </button>
  `;
}

function renderResults() {
  if (state.search) {
    const matches = getFilteredBodies();
    refs.resultsHeading.textContent = `Search results`;
    refs.resultsCaption.textContent = `${matches.length} bodies match “${refs.searchInput.value.trim()}”.`;
    refs.resultsContent.innerHTML =
      matches.length > 0
        ? `<div class="body-grid">${matches.map(makeBodyCard).join("")}</div>`
        : `<div class="empty-state">No bodies matched this search. Try a moon name, a provisional designation, or switch the body filter.</div>`;
    hydrateResultCards();
    return;
  }

  if (state.system === "overview") {
    refs.resultsHeading.textContent = "System overview";
    refs.resultsCaption.textContent =
      "Use the system rail to drop into one planetary system at a time, or search globally across all worlds.";
    refs.resultsContent.innerHTML = `<div class="overview-grid">${data.systems
      .map(makeSystemCard)
      .join("")}</div>`;
    refs.resultsContent.querySelectorAll(".system-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.system = card.dataset.system;
        refs.systemSelect.value = state.system;
        const primary = data.bodies.find((body) => body.id === slugify(card.dataset.system));
        if (primary) {
          state.selectedId = primary.id;
        }
        render();
      });
      hydrateOrb(card.querySelector(".orb-swatch"), bodyById.get(slugify(card.dataset.system)));
    });
    return;
  }

  const system = data.systems.find((item) => item.name === state.system);
  const primary = data.bodies.find((body) => body.id === slugify(system.name));
  const bodies = getFilteredBodies();

  refs.resultsHeading.textContent = `${system.name} system`;
  refs.resultsCaption.textContent = `${system.moon_count} moons in the current roster, with ${system.measured_moon_count} moons carrying JPL physical rows in this first pass.`;

  refs.resultsContent.innerHTML = `
    <div class="system-section">
      <section class="section-banner">
        <p class="panel-label">System Focus</p>
        <h3>${escapeHtml(system.name)}</h3>
        <p>${escapeHtml(primary.summary)}</p>
      </section>
      <div class="body-grid">${bodies.map(makeBodyCard).join("")}</div>
    </div>
  `;
  hydrateResultCards();
}

function makeSystemCard(system) {
  const primary = bodyById.get(slugify(system.name));
  return `
    <article class="system-card" data-system="${system.name}">
      <div class="card-top">
        <div class="orb-swatch" data-body-id="${primary.id}"></div>
        <div class="card-copy">
          <strong>${escapeHtml(system.name)}</strong>
          <p>${escapeHtml(system.class_label)} with ${system.moon_count} moons.</p>
        </div>
      </div>
      <div class="chip-row">
        <span class="chip">${escapeHtml(system.zone)} solar system</span>
        <span class="chip">${formatInteger(system.measured_moon_count)} measured moons</span>
      </div>
      <ul>
        ${system.headline_bodies
          .slice(1)
          .map((name) => `<li>${escapeHtml(name)}</li>`)
          .join("")}
      </ul>
    </article>
  `;
}

function makeBodyCard(body) {
  return `
    <article class="body-card ${state.selectedId === body.id ? "selected" : ""}" data-body-id="${body.id}">
      <div class="card-top">
        <div class="orb-swatch" data-body-id="${body.id}"></div>
        <div class="card-copy">
          <h3>${escapeHtml(body.name)}</h3>
          <p>${escapeHtml(getBodySubtitle(body))}</p>
        </div>
      </div>
      <div class="chip-row">
        <span class="chip">${escapeHtml(body.class_label)}</span>
        <span class="chip">${escapeHtml(getCardMetric(body))}</span>
      </div>
    </article>
  `;
}

function hydrateResultCards() {
  refs.resultsContent.querySelectorAll(".body-card").forEach((card) => {
    const body = bodyById.get(card.dataset.bodyId);
    if (!body) {
      return;
    }
    hydrateOrb(card.querySelector(".orb-swatch"), body);
    card.addEventListener("click", () => {
      state.selectedId = body.id;
      renderDetail();
      refs.resultsContent.querySelectorAll(".body-card").forEach((node) => {
        node.classList.toggle("selected", node.dataset.bodyId === body.id);
      });
    });
  });
}

function renderDetail() {
  const body = bodyById.get(state.selectedId);
  if (!body) {
    refs.detailHeading.textContent = "Choose a world";
    refs.detailContent.innerHTML = `<div class="empty-state">No body is selected.</div>`;
    return;
  }

  refs.detailHeading.textContent = body.name;
  refs.detailContent.innerHTML = `
    <section class="portrait-card">
      <div class="portrait-stage">
        <div class="orb-swatch portrait-orb" id="portrait-orb"></div>
        <div class="portrait-label">
          <h3>${escapeHtml(body.name)}</h3>
          <p>${escapeHtml(body.summary)}</p>
        </div>
      </div>
      <div class="detail-tags">
        <span>${escapeHtml(getBodySubtitle(body))}</span>
        <span>${escapeHtml(body.measurement_tier)}</span>
        ${body.provisional_designation ? `<span>${escapeHtml(body.provisional_designation)}</span>` : ""}
      </div>
    </section>

    <section class="fact-card">
      <p class="panel-label">Quick Facts</p>
      <dl class="fact-list">
        ${makeFact("Type", body.class_label)}
        ${makeFact("System", body.system)}
        ${makeFact("Primary", body.primary || "Self")}
        ${makeFact("Mean Radius", formatDistance(body.mean_radius_km))}
        ${makeFact("Mass", formatMass(body.mass_10e24_kg))}
        ${makeFact("Density", formatDensity(body.density_g_cm3))}
        ${makeFact("Gravity", formatGravity(body.gravity_m_s2))}
        ${makeFact("Escape Velocity", formatVelocity(body.escape_velocity_km_s))}
        ${makeFact("Orbital Period", formatYears(body.orbital_period_years))}
        ${makeFact("Rotation Period", formatDays(body.rotation_period_days))}
        ${makeFact("Discovery Year", body.discovery_year ? String(body.discovery_year) : body.discovery_date)}
        ${makeFact("Discoverer", body.discoverer)}
      </dl>
      <div class="source-chips">
        ${body.source_urls
          .map(
            (url) =>
              `<a class="source-chip" href="${url}" target="_blank" rel="noreferrer">${escapeHtml(
                sourceLabelForUrl(url)
              )}</a>`
          )
          .join("")}
      </div>
    </section>
  `;

  hydrateOrb(document.querySelector("#portrait-orb"), body);
}

function makeFact(label, value) {
  return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || "Not in first-pass data")}</dd></div>`;
}

function renderSources() {
  const selectedStarSystem = getSelectedStarSystem();
  refs.sourcesPanel.innerHTML = `
    <section class="sources-block">
      <div class="panel-heading">
        <div>
          <p class="panel-label">Data Stack</p>
          <h2>Public datasets behind this atlas</h2>
        </div>
      </div>
      <p class="sources-intro">
        Snapshot date: ${escapeHtml(
          data.metadata.snapshot_date
        )}. The current build uses official JPL and USGS tables for facts and system rosters, then layers in NASA mapping and image sources as future backfill targets. The star-system planet rosters below are curated from NASA Exoplanet Archive overview pages checked on April 25, 2026.
      </p>
      <div class="sources-grid">
        ${data.metadata.dataset_catalog
          .map(
            (dataset) => `
              <article class="dataset-card">
                <strong>${escapeHtml(dataset.title)}</strong>
                <p>${escapeHtml(dataset.agency)}</p>
                <p>${escapeHtml(dataset.role)}</p>
                <p><a href="${dataset.url}" target="_blank" rel="noreferrer">${escapeHtml(dataset.url)}</a></p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="star-systems-block">
      <div class="panel-heading">
        <div>
          <p class="panel-label">Beyond The Atlas</p>
          <h2>Known star systems</h2>
        </div>
      </div>
      <p class="sources-intro">
        This companion list is intentionally small and curated. It gives the solar system a wider neighborhood by naming a few nearby or especially famous star systems beyond the Sun.
      </p>
      <div class="star-system-grid">
        ${KNOWN_STAR_SYSTEMS.map(makeStarSystemCard).join("")}
      </div>
      <section class="star-system-detail-card">
        <div class="panel-heading">
          <div>
            <p class="panel-label">Selected System</p>
            <h2>${escapeHtml(selectedStarSystem.name)}</h2>
          </div>
          <p class="panel-caption">${escapeHtml(
            summarizeStarSystemPlanets(selectedStarSystem)
          )}</p>
        </div>
        <p class="star-system-detail-note">${escapeHtml(selectedStarSystem.note)}</p>
        <div class="detail-tags">
          <span>${escapeHtml(selectedStarSystem.type)}</span>
          <span>${escapeHtml(selectedStarSystem.distance)}</span>
          <span>${escapeHtml(summarizeStarSystemPlanets(selectedStarSystem))}</span>
        </div>
        <div class="planet-list">
          ${
            selectedStarSystem.planets.length
              ? selectedStarSystem.planets.map(makePlanetListItem).join("")
              : `<div class="star-system-empty">No confirmed planets are surfaced for this system in the current atlas snapshot.</div>`
          }
        </div>
        ${
          selectedStarSystem.caveat
            ? `<p class="star-system-caveat">${escapeHtml(selectedStarSystem.caveat)}</p>`
            : ""
        }
        <div class="source-chips">
          ${selectedStarSystem.source_urls
            .map(
              (url) =>
                `<a class="source-chip" href="${url}" target="_blank" rel="noreferrer">${escapeHtml(
                  sourceLabelForUrl(url)
                )}</a>`
            )
            .join("")}
        </div>
      </section>
    </section>
  `;

  refs.sourcesPanel.querySelectorAll(".star-system-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedStarSystemId = button.dataset.starSystemId;
      renderSources();
    });
  });
}

function makeStarSystemCard(system) {
  return `
    <button
      class="star-system-card ${state.selectedStarSystemId === system.id ? "active" : ""}"
      type="button"
      data-star-system-id="${system.id}"
    >
      <div class="star-system-header">
        <strong>${escapeHtml(system.name)}</strong>
        <span class="star-system-distance">${escapeHtml(system.distance)}</span>
      </div>
      <p class="star-system-type">${escapeHtml(system.type)}</p>
      <p class="star-system-note">${escapeHtml(system.note)}</p>
      <p class="star-system-summary">${escapeHtml(summarizeStarSystemPlanets(system))}</p>
    </button>
  `;
}

function getSelectedStarSystem() {
  return starSystemById.get(state.selectedStarSystemId) || KNOWN_STAR_SYSTEMS[0];
}

function summarizeStarSystemPlanets(system) {
  if (!system.planets.length) {
    return "Planet list pending";
  }

  const counts = system.planets.reduce((acc, planet) => {
    acc[planet.status] = (acc[planet.status] || 0) + 1;
    return acc;
  }, {});

  const parts = [];
  if (counts.recognized) parts.push(`${counts.recognized} listed planets`);
  if (counts.confirmed) {
    parts.push(
      `${counts.confirmed} confirmed planet${counts.confirmed === 1 ? "" : "s"}`
    );
  }
  if (counts.candidate) parts.push(`${counts.candidate} candidate${counts.candidate === 1 ? "" : "s"}`);
  if (counts.controversial) {
    parts.push(
      `${counts.controversial} controversial planet${counts.controversial === 1 ? "" : "s"}`
    );
  }
  return parts.join(", ");
}

function makePlanetListItem(planet) {
  return `
    <article class="planet-item">
      <div class="planet-item-top">
        <strong>${escapeHtml(planet.name)}</strong>
        <span class="planet-status tone-${escapeHtml(planet.status)}">${escapeHtml(
          planet.status
        )}</span>
      </div>
      <p>${escapeHtml(planet.detail)}</p>
    </article>
  `;
}

function setupSpaceScene() {
  spaceState.ctx = refs.spaceCanvas.getContext("2d");
  generateSpaceStars();
  resizeSpaceCanvas();

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
      resizeSpaceCanvas();
    });
    resizeObserver.observe(refs.spaceStage);
  } else {
    window.addEventListener("resize", resizeSpaceCanvas);
  }

  refs.spaceCanvas.addEventListener("pointerdown", handleSpacePointerDown);
  refs.spaceCanvas.addEventListener("pointermove", handleSpacePointerMove);
  refs.spaceCanvas.addEventListener("pointerleave", () => {
    if (!spaceState.dragging) {
      spaceState.hoverId = null;
      refs.spaceCanvas.style.cursor = "grab";
    }
  });
  window.addEventListener("pointerup", handleSpacePointerUp);
  refs.spaceCanvas.addEventListener("wheel", handleSpaceWheel, { passive: false });
  requestAnimationFrame(drawSpaceFrame);
}

function generateSpaceStars() {
  let seed = 73;
  const nextRandom = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  spaceState.stars = Array.from({ length: 180 }, () => ({
    x: nextRandom(),
    y: nextRandom(),
    radius: 0.6 + nextRandom() * 1.6,
    alpha: 0.22 + nextRandom() * 0.62,
    twinkle: 0.5 + nextRandom() * 1.6,
  }));
}

function resizeSpaceCanvas() {
  const rect = refs.spaceStage.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    return;
  }
  const dpr = window.devicePixelRatio || 1;
  spaceState.dpr = dpr;
  spaceState.width = Math.round(rect.width * dpr);
  spaceState.height = Math.round(rect.height * dpr);
  refs.spaceCanvas.width = spaceState.width;
  refs.spaceCanvas.height = spaceState.height;
}

function syncSpaceCamera(forceReset) {
  const viewKey = `${state.system}|${state.spaceScale}`;
  if (!forceReset && spaceState.lastViewKey === viewKey) {
    return;
  }
  spaceState.lastViewKey = viewKey;
  spaceState.yaw = state.system === "overview" ? 0.86 : 1.02;
  spaceState.pitch = state.system === "overview" ? 0.56 : 0.48;
  if (state.system === "overview") {
    spaceState.distance = state.spaceScale === "spread" ? 1500 : 1140;
  } else {
    spaceState.distance = state.spaceScale === "spread" ? 1080 : 820;
  }
}

function handleSpacePointerDown(event) {
  spaceState.dragging = true;
  spaceState.pointerMoved = false;
  spaceState.lastPointerX = event.clientX;
  spaceState.lastPointerY = event.clientY;
  refs.spaceCanvas.classList.add("is-dragging");
  refs.spaceCanvas.setPointerCapture?.(event.pointerId);
}

function handleSpacePointerMove(event) {
  const point = getCanvasPointer(event);
  if (spaceState.dragging) {
    const deltaX = event.clientX - spaceState.lastPointerX;
    const deltaY = event.clientY - spaceState.lastPointerY;
    if (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1) {
      spaceState.pointerMoved = true;
    }
    spaceState.yaw += deltaX * 0.0052;
    spaceState.pitch = clamp(spaceState.pitch + deltaY * 0.0036, -1.2, 1.2);
    spaceState.lastPointerX = event.clientX;
    spaceState.lastPointerY = event.clientY;
    return;
  }

  const hovered = hitTestSpace(point.x, point.y);
  spaceState.hoverId = hovered?.id || null;
  refs.spaceCanvas.style.cursor = hovered ? "pointer" : "grab";
}

function handleSpacePointerUp(event) {
  const point = getCanvasPointer(event);
  const hit = hitTestSpace(point.x, point.y);
  if (spaceState.dragging && !spaceState.pointerMoved && hit?.id) {
    state.selectedId = hit.id;
    render();
  }
  spaceState.dragging = false;
  spaceState.pointerMoved = false;
  refs.spaceCanvas.classList.remove("is-dragging");
  refs.spaceCanvas.style.cursor = hit ? "pointer" : "grab";
}

function handleSpaceWheel(event) {
  event.preventDefault();
  const zoomFactor = 1 + Math.sign(event.deltaY) * 0.08;
  spaceState.distance = clamp(
    spaceState.distance * zoomFactor,
    state.system === "overview" ? 620 : 360,
    state.system === "overview" ? 2600 : 1800
  );
}

function getCanvasPointer(event) {
  const rect = refs.spaceCanvas.getBoundingClientRect();
  const scaleX = rect.width ? spaceState.width / rect.width : 1;
  const scaleY = rect.height ? spaceState.height / rect.height : 1;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function hitTestSpace(x, y) {
  for (let index = spaceState.hitBodies.length - 1; index >= 0; index -= 1) {
    const body = spaceState.hitBodies[index];
    const dx = x - body.x;
    const dy = y - body.y;
    if (dx * dx + dy * dy <= body.screenRadius * body.screenRadius) {
      return body;
    }
  }
  return null;
}

function drawSpaceFrame(now) {
  renderSpaceScene(now);
  requestAnimationFrame(drawSpaceFrame);
}

function renderSpaceScene(now) {
  if (!spaceState.ctx || !spaceState.width || !spaceState.height) {
    return;
  }

  const ctx = spaceState.ctx;
  const width = spaceState.width;
  const height = spaceState.height;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  drawSpaceBackdrop(ctx, width, height, now);

  const scene = buildSpaceScene(now);
  const projectedBodies = [];

  for (const body of scene.bodies) {
    const projected = projectSpacePoint(body.position, width, height);
    if (!projected) {
      continue;
    }
    const screenRadius = Math.max(1.8 * spaceState.dpr, body.visualRadius * projected.scale);
    projectedBodies.push({
      ...body,
      ...projected,
      screenRadius,
    });
  }

  drawOrbitSet(ctx, scene);
  projectedBodies.sort((left, right) => right.depth - left.depth);
  spaceState.hitBodies = projectedBodies.filter((body) => body.canSelect);

  for (const body of projectedBodies) {
    drawSpaceBody(ctx, body);
  }

  const highlighted = projectedBodies.filter(
    (body) => body.id === state.selectedId || body.id === spaceState.hoverId
  );
  for (const body of highlighted) {
    drawBodyLabel(ctx, body);
  }
}

function drawSpaceBackdrop(ctx, width, height, now) {
  ctx.fillStyle = "#030812";
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.22,
    height * 0.28,
    0,
    width * 0.22,
    height * 0.28,
    width * 0.54
  );
  glow.addColorStop(0, "rgba(113, 215, 255, 0.08)");
  glow.addColorStop(1, "rgba(3, 8, 18, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  for (const star of spaceState.stars) {
    const twinkle = 0.75 + 0.25 * Math.sin(now * 0.0012 * star.twinkle + star.x * 18);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha * twinkle})`;
    ctx.beginPath();
    ctx.arc(star.x * width, star.y * height, star.radius * spaceState.dpr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOrbitSet(ctx, scene) {
  const orbitBodies = scene.bodies.filter((body) => body.orbitRadius);
  const totalOrbits = orbitBodies.length;

  for (const body of orbitBodies) {
    if (!shouldDrawOrbit(body, totalOrbits, scene.mode)) {
      continue;
    }

    ctx.beginPath();
    let firstPoint = true;
    const segments = body.id === state.selectedId ? 96 : 56;
    for (let step = 0; step <= segments; step += 1) {
      const angle = (step / segments) * Math.PI * 2;
      const point = projectSpacePoint(orbitPoint(body, angle), spaceState.width, spaceState.height);
      if (!point) {
        continue;
      }
      if (firstPoint) {
        ctx.moveTo(point.x, point.y);
        firstPoint = false;
      } else {
        ctx.lineTo(point.x, point.y);
      }
    }
    ctx.strokeStyle =
      body.id === state.selectedId
        ? "rgba(241, 179, 106, 0.44)"
        : body.body?.class_label === "major moon"
          ? "rgba(113, 215, 255, 0.22)"
          : "rgba(255, 255, 255, 0.09)";
    ctx.lineWidth = body.id === state.selectedId ? 2 * spaceState.dpr : 1 * spaceState.dpr;
    ctx.stroke();
  }
}

function shouldDrawOrbit(body, totalOrbits, mode) {
  if (mode === "overview") {
    return true;
  }
  if (body.id === state.selectedId || body.id === spaceState.hoverId) {
    return true;
  }
  if (body.body?.class_label === "major moon") {
    return true;
  }
  if (body.body?.measurement_tier === "physical parameters" && body.orbitIndex < 18) {
    return true;
  }
  return totalOrbits <= 24 ? true : body.orbitIndex < 10;
}

function buildSpaceScene(now) {
  const time = now * 0.00024;
  return state.system === "overview"
    ? buildOverviewScene(time)
    : buildSystemScene(state.system, time);
}

function buildOverviewScene(time) {
  const bodies = [
    {
      id: SUN_BODY.id,
      name: SUN_BODY.name,
      canSelect: true,
      visualRadius: 40,
      position: { x: 0, y: 0, z: 0 },
      body: SUN_BODY,
      system: SUN_BODY.system,
      rings: false,
      isSun: true,
    },
  ];

  for (const system of data.systems) {
    const body = bodyById.get(slugify(system.name));
    const seed = hashString(body.name);
    const orbitalScale = Math.pow(Math.max(body.orbital_period_years || 1, 0.12), 2 / 3);
    const orbitMetric = Math.log1p(orbitalScale);
    const base = state.spaceScale === "spread" ? 96 : 74;
    const spread = state.spaceScale === "spread" ? 170 : 128;
    const orbitRadius = base + orbitMetric * spread;
    const speed = 0.72 / Math.max(0.7, Math.log1p((body.orbital_period_years || 1) * 2.8));
    const orbitTilt = (((seed >> 2) % 7) - 3) * 0.05;
    const orbitNode = ((seed % 360) * Math.PI) / 180;
    bodies.push({
      id: body.id,
      name: body.name,
      canSelect: true,
      visualRadius: visualRadiusForScene(body, "overview"),
      position: orbitPoint(
        {
          orbitRadius,
          orbitTilt,
          orbitNode,
        },
        time * speed + seed * 0.0008
      ),
      orbitRadius,
      orbitTilt,
      orbitNode,
      orbitIndex: body.sort_order,
      body,
      rings: body.rings,
      system: body.name,
    });
  }

  return { mode: "overview", bodies };
}

function buildSystemScene(systemName, time) {
  const primary = bodyById.get(slugify(systemName));
  const moons = data.bodies.filter((body) => body.primary === systemName);
  const bodies = [
    {
      id: primary.id,
      name: primary.name,
      canSelect: true,
      visualRadius: visualRadiusForScene(primary, "system"),
      position: { x: 0, y: 0, z: 0 },
      body: primary,
      rings: primary.rings,
      system: primary.name,
    },
  ];

  moons.forEach((moon, index) => {
    const seed = hashString(moon.id);
    const base = state.spaceScale === "spread" ? 98 : 76;
    const spacing = state.spaceScale === "spread" ? 38 : 29;
    const orbitRadius = base + Math.sqrt(index + 1) * spacing;
    const orbitTilt = (((seed >> 3) % 13) - 6) * 0.028;
    const orbitNode = ((seed % 360) * Math.PI) / 180;
    const speed = 2.2 / Math.pow(index + 1.8, 0.43);
    const angle = time * speed + seed * 0.0014;
    bodies.push({
      id: moon.id,
      name: moon.name,
      canSelect: true,
      visualRadius: visualRadiusForScene(moon, "system"),
      position: orbitPoint({ orbitRadius, orbitTilt, orbitNode }, angle),
      orbitRadius,
      orbitTilt,
      orbitNode,
      orbitIndex: index,
      body: moon,
      rings: false,
      system: systemName,
    });
  });

  return { mode: "system", bodies };
}

function visualRadiusForScene(body, mode) {
  const radius = body.mean_radius_km || body.radius_km || 100;
  if (!body.primary) {
    if (mode === "overview") {
      return clamp(12, 26, 8 + Math.pow(radius / 600, 0.3) * 8);
    }
    if (body.class_label === "gas giant") {
      return 34;
    }
    if (body.class_label === "ice giant") {
      return 30;
    }
    return body.kind === "dwarf planet" ? 24 : 22;
  }

  if (body.class_label === "major moon") {
    return clamp(4, 12, 3.4 + Math.pow(radius / 180, 0.33) * 2.8);
  }

  if (body.measurement_tier === "physical parameters") {
    return clamp(2.4, 8.5, 2.3 + Math.pow(radius / 110, 0.28) * 1.9);
  }

  return clamp(1.6, 4.8, 1.7 + (hashString(body.id) % 13) * 0.12);
}

function orbitPoint(body, angle) {
  const base = {
    x: Math.cos(angle) * body.orbitRadius,
    y: 0,
    z: Math.sin(angle) * body.orbitRadius,
  };
  return rotateY(rotateX(base, body.orbitTilt || 0), body.orbitNode || 0);
}

function projectSpacePoint(point, width, height) {
  let transformed = rotateY(point, -spaceState.yaw);
  transformed = rotateX(transformed, -spaceState.pitch);
  const depth = transformed.z + spaceState.distance;
  if (depth <= 10) {
    return null;
  }
  const focalLength = Math.min(width, height) * 0.96;
  const scale = focalLength / depth;
  return {
    x: width * 0.5 + transformed.x * scale,
    y: height * 0.52 - transformed.y * scale,
    depth,
    scale,
  };
}

function drawSpaceBody(ctx, projected) {
  const radius = projected.screenRadius;
  const body = projected.body;
  const palette = paletteForBody(body, projected.isSun);

  if (projected.isSun) {
    const glow = ctx.createRadialGradient(
      projected.x,
      projected.y,
      radius * 0.2,
      projected.x,
      projected.y,
      radius * 3.2
    );
    glow.addColorStop(0, "rgba(255, 232, 166, 0.48)");
    glow.addColorStop(1, "rgba(255, 232, 166, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(projected.x, projected.y, radius * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (projected.rings) {
    ctx.save();
    ctx.translate(projected.x, projected.y);
    ctx.rotate(-0.26);
    ctx.strokeStyle = palette.ring;
    ctx.lineWidth = Math.max(1.4 * spaceState.dpr, radius * 0.16);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.9, radius * 0.72, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const gradient = ctx.createRadialGradient(
    projected.x - radius * 0.35,
    projected.y - radius * 0.35,
    Math.max(radius * 0.2, 1),
    projected.x,
    projected.y,
    radius
  );
  gradient.addColorStop(0, palette.highlight);
  gradient.addColorStop(0.5, palette.mid);
  gradient.addColorStop(1, palette.shadow);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(projected.x, projected.y, radius, 0, Math.PI * 2);
  ctx.fill();

  if (body && ["gas giant", "ice giant"].includes(body.class_label)) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(projected.x, projected.y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = Math.max(1, radius * 0.12);
    for (let band = -2; band <= 2; band += 1) {
      ctx.beginPath();
      ctx.ellipse(
        projected.x,
        projected.y + band * radius * 0.2,
        radius * 1.05,
        radius * (0.18 + Math.abs(band) * 0.02),
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  if (body && (body.kind === "moon" || ["Mercury", "Mars", "Pluto"].includes(body.name))) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.beginPath();
    ctx.arc(projected.x - radius * 0.18, projected.y + radius * 0.12, radius * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(projected.x + radius * 0.22, projected.y - radius * 0.08, radius * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  if (projected.id === state.selectedId || projected.id === spaceState.hoverId) {
    ctx.strokeStyle =
      projected.id === state.selectedId ? "rgba(241, 179, 106, 0.92)" : "rgba(113, 215, 255, 0.84)";
    ctx.lineWidth = Math.max(1.4 * spaceState.dpr, radius * 0.12);
    ctx.beginPath();
    ctx.arc(projected.x, projected.y, radius + 3 * spaceState.dpr, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawBodyLabel(ctx, body) {
  const label = body.name;
  ctx.save();
  ctx.font = `${Math.round(12 * spaceState.dpr)}px ${getComputedStyle(document.body).fontFamily}`;
  const width = ctx.measureText(label).width + 22 * spaceState.dpr;
  const height = 26 * spaceState.dpr;
  const x = clamp(body.x - width * 0.5, 12 * spaceState.dpr, spaceState.width - width - 12 * spaceState.dpr);
  const y = clamp(body.y - body.screenRadius - 20 * spaceState.dpr, 12 * spaceState.dpr, spaceState.height - height - 12 * spaceState.dpr);
  ctx.fillStyle = "rgba(5, 12, 22, 0.86)";
  ctx.beginPath();
  roundRectPath(ctx, x, y, width, height, 999 * spaceState.dpr);
  ctx.fill();
  ctx.strokeStyle = body.id === state.selectedId ? "rgba(241, 179, 106, 0.42)" : "rgba(113, 215, 255, 0.28)";
  ctx.lineWidth = 1 * spaceState.dpr;
  ctx.stroke();
  ctx.fillStyle = "#eef5ff";
  ctx.fillText(label, x + 11 * spaceState.dpr, y + 17 * spaceState.dpr);
  ctx.restore();
}

function paletteForBody(body, isSun = false) {
  const theme = getVisualTheme(body, isSun);
  return {
    highlight: mixColor(theme.accent, "#ffffff", 0.42),
    mid: mixColor(theme.base, theme.accent, 0.18),
    shadow: mixColor(theme.shadow, "#000000", 0.2),
    ring: `rgba(${hexToRgb(theme.accent).r}, ${hexToRgb(theme.accent).g}, ${hexToRgb(theme.accent).b}, 0.42)`,
    texture: theme.texture,
  };
}

function getVisualTheme(body, isSun = false) {
  if (isSun || body?.id === "sun" || body?.name === "Sun") {
    return BODY_VISUALS.Sun;
  }
  if (body?.name && BODY_VISUALS[body.name]) {
    return BODY_VISUALS[body.name];
  }
  if (body?.kind === "moon") {
    return MOON_SYSTEM_VISUALS[body.primary || body.system] || MOON_SYSTEM_VISUALS.Pluto;
  }
  if (body?.name && SYSTEM_THEME[body.name]) {
    const theme = SYSTEM_THEME[body.name];
    return {
      ...theme,
      texture: inferTexture(body),
    };
  }
  if (body?.system && SYSTEM_THEME[body.system]) {
    const theme = SYSTEM_THEME[body.system];
    return {
      ...theme,
      texture: inferTexture(body),
    };
  }
  return {
    ...SYSTEM_THEME.Earth,
    texture: inferTexture(body),
  };
}

function inferTexture(body) {
  if (!body) {
    return "clouded";
  }
  if (["Jupiter", "Saturn", "Uranus", "Neptune"].includes(body.name)) {
    return "banded";
  }
  if (["Venus", "Earth", "Titan"].includes(body.name)) {
    return "clouded";
  }
  if (body.kind === "moon" || ["Mercury", "Mars", "Pluto"].includes(body.name)) {
    return "cratered";
  }
  return body.class_label === "gas giant" || body.class_label === "ice giant"
    ? "banded"
    : "clouded";
}

function rotateX(point, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x,
    y: point.y * cos - point.z * sin,
    z: point.y * sin + point.z * cos,
  };
}

function rotateY(point, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x * cos + point.z * sin,
    y: point.y,
    z: -point.x * sin + point.z * cos,
  };
}

function roundRectPath(ctx, x, y, width, height, radius) {
  const clamped = Math.min(radius, width * 0.5, height * 0.5);
  ctx.moveTo(x + clamped, y);
  ctx.arcTo(x + width, y, x + width, y + height, clamped);
  ctx.arcTo(x + width, y + height, x, y + height, clamped);
  ctx.arcTo(x, y + height, x, y, clamped);
  ctx.arcTo(x, y, x + width, y, clamped);
}

function getFilteredBodies() {
  return sortBodies(allBodies.filter(bodyMatchesFilters));
}

function sortBodies(bodies) {
  const list = [...bodies];
  list.sort((left, right) => {
    if (state.sort === "radius") {
      return (right.mean_radius_km || -1) - (left.mean_radius_km || -1) || left.name.localeCompare(right.name);
    }
    if (state.sort === "discovery") {
      return (right.discovery_year || -1) - (left.discovery_year || -1) || left.name.localeCompare(right.name);
    }
    if (state.sort === "name") {
      return left.name.localeCompare(right.name);
    }
    return (left.sort_order || 999999) - (right.sort_order || 999999) || left.name.localeCompare(right.name);
  });
  return list;
}

function ensureSelectedBody() {
  if (!bodyById.has(state.selectedId)) {
    state.selectedId = data.metadata.default_selection_id;
  }
  const visibleBodies = getFilteredBodies();
  if (visibleBodies.length === 0) {
    return;
  }
  if (!visibleBodies.some((body) => body.id === state.selectedId)) {
    if (state.system !== "overview") {
      const primary = bodyById.get(slugify(state.system));
      state.selectedId = primary?.id || visibleBodies[0].id;
      return;
    }
    state.selectedId = visibleBodies[0].id;
  }
}

function bodyMatchesFilters(body) {
  if (state.system !== "overview" && body.system !== state.system) {
    return false;
  }
  if (body.id === "sun") {
    return state.system === "overview" && !["moon", "major", "measured", "discovery"].includes(state.kind);
  }
  if (state.kind === "primary" && body.primary) {
    return false;
  }
  if (state.kind === "moon" && body.kind !== "moon") {
    return false;
  }
  if (state.kind === "major" && body.class_label !== "major moon") {
    return false;
  }
  if (state.kind === "measured" && body.measurement_tier !== "physical parameters") {
    return false;
  }
  if (state.kind === "discovery" && body.measurement_tier !== "discovery metadata") {
    return false;
  }
  if (state.search && !body.search_blob.includes(state.search)) {
    return false;
  }
  return true;
}

function getBodySubtitle(body) {
  if (body.id === "sun") {
    return "star at the center of the solar system";
  }
  if (!body.primary) {
    return `${body.class_label} in the ${body.zone} solar system`;
  }
  return `${body.class_label} of ${body.primary}`;
}

function getCardMetric(body) {
  if (body.id === "sun") {
    return `${formatInteger(body.moon_count)} primary systems`;
  }
  if (!body.primary) {
    return body.moon_count === 1 ? "1 moon" : `${formatInteger(body.moon_count)} moons`;
  }
  if (body.mean_radius_km) {
    return `${formatNumber(body.mean_radius_km, 0)} km radius`;
  }
  if (body.discovery_year) {
    return `Discovered ${body.discovery_year}`;
  }
  return body.measurement_tier;
}

function hydrateOrb(node, body) {
  if (!node || !body) {
    return;
  }
  const visual = buildVisual(body);
  node.style.backgroundImage = visual.background;
  node.classList.toggle("texture-banded", visual.texture === "banded");
  node.classList.toggle("texture-cratered", visual.texture === "cratered");
  node.classList.toggle("texture-clouded", visual.texture === "clouded");
  node.classList.toggle("has-rings", !!body.rings);
  node.style.setProperty("--ring-color", visual.ringColor);
}

function buildVisual(body) {
  const theme = getVisualTheme(body, body?.id === "sun");
  const seed = hashString(body.name);
  const highlight = mixColor(theme.accent, "#ffffff", 0.35 + (seed % 7) * 0.03);
  const mid = mixColor(theme.base, theme.accent, 0.18 + (seed % 11) * 0.02);
  const shadow = mixColor(theme.shadow, "#000000", 0.12 + (seed % 5) * 0.04);
  const glaze = mixColor(theme.accent, "#ffffff", 0.14);
  const craterA = mixColor(theme.shadow, "#000000", 0.26);
  const craterB = mixColor(theme.accent, "#ffffff", 0.18);
  let texture = "cratered";
  let overlays = [
    `radial-gradient(circle at 28% 28%, ${highlight} 0%, ${glaze} 13%, ${mid} 39%, ${shadow} 100%)`,
  ];

  if (theme.texture === "banded") {
    texture = "banded";
    overlays.push(
      `repeating-linear-gradient(170deg, transparent 0 8%, rgba(255,255,255,0.12) 8% 13%, transparent 13% 20%, rgba(0,0,0,0.12) 20% 24%, transparent 24% 32%)`
    );
  } else if (theme.texture === "mottled") {
    texture = "cratered";
    overlays.push(
      `radial-gradient(circle at 22% 34%, rgba(255,255,255,0.14) 0 9%, transparent 10%), radial-gradient(circle at 70% 28%, rgba(0,0,0,0.14) 0 7%, transparent 8%), radial-gradient(circle at 58% 72%, rgba(255,255,255,0.12) 0 8%, transparent 9%), radial-gradient(circle at 34% 68%, rgba(0,0,0,0.12) 0 6%, transparent 7%)`
    );
  } else if (theme.texture === "clouded") {
    texture = "clouded";
    overlays.push(
      `radial-gradient(ellipse at 50% 34%, rgba(255,255,255,0.2), transparent 42%), radial-gradient(ellipse at 66% 68%, rgba(255,255,255,0.12), transparent 48%)`
    );
  } else {
    texture = "cratered";
    overlays.push(
      `radial-gradient(circle at 22% 38%, ${craterA} 0 6%, transparent 6.5%), radial-gradient(circle at 72% 24%, ${craterB} 0 4%, transparent 4.5%), radial-gradient(circle at 66% 68%, ${craterA} 0 7%, transparent 7.5%)`
    );
  }

  return {
    texture,
    ringColor: mixColor(theme.accent, "#ffffff", 0.28),
    background: overlays.join(", "),
  };
}

function hashString(value) {
  let hash = 0;
  for (const char of value) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return hash;
}

function mixColor(a, b, amount) {
  const left = hexToRgb(a);
  const right = hexToRgb(b);
  const mixed = {
    r: Math.round(left.r + (right.r - left.r) * amount),
    g: Math.round(left.g + (right.g - left.g) * amount),
    b: Math.round(left.b + (right.b - left.b) * amount),
  };
  return `rgb(${mixed.r}, ${mixed.g}, ${mixed.b})`;
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  const chunk = normalized.length === 3
    ? normalized
        .split("")
        .map((char) => char + char)
        .join("")
    : normalized;
  return {
    r: parseInt(chunk.slice(0, 2), 16),
    g: parseInt(chunk.slice(2, 4), 16),
    b: parseInt(chunk.slice(4, 6), 16),
  };
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatInteger(value) {
  return Number(value || 0).toLocaleString();
}

function formatNumber(value, decimals = 1) {
  return value == null ? null : Number(value).toLocaleString(undefined, {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
}

function formatDistance(value) {
  return value == null ? null : `${formatNumber(value, 1)} km`;
}

function formatMass(value) {
  return value == null ? null : `${formatNumber(value, 6)} ×10^24 kg`;
}

function formatDensity(value) {
  return value == null ? null : `${formatNumber(value, 3)} g/cm³`;
}

function formatGravity(value) {
  return value == null ? null : `${formatNumber(value, 2)} m/s²`;
}

function formatVelocity(value) {
  return value == null ? null : `${formatNumber(value, 2)} km/s`;
}

function formatDays(value) {
  return value == null ? null : `${formatNumber(value, 3)} days`;
}

function formatYears(value) {
  return value == null ? null : `${formatNumber(value, 3)} years`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function sourceLabelForUrl(url) {
  if (url.includes("/planets/phys_par")) return "JPL planet physics";
  if (url.includes("/sats/phys_par")) return "JPL moon physics";
  if (url.includes("/sats/discovery")) return "JPL discovery";
  if (url.includes("planetarynames")) return "USGS naming";
  if (url.includes("exoplanetarchive.ipac.caltech.edu")) return "NASA Exoplanet Archive";
  if (url.includes("science.nasa.gov/solar-system")) return "NASA Solar System";
  if (url.includes("science.nasa.gov/exoplanets")) return "NASA Exoplanets";
  if (url.includes("science.nasa.gov/sun")) return "NASA Sun";
  return "Source";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
