const STORAGE_OFFERS_KEY = "escale_maroc_offers_v1";
const STORAGE_SETTINGS_KEY = "escale_maroc_settings_v1";

const DEFAULT_OFFERS = [
  {
    id: "marrakech-hotel",
    title: "Riads & Hôtels à Marrakech",
    destination: "Marrakech",
    type: "Hôtel",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=900&q=75",
    description: "Sélection d'hébergements en médina et en zone touristique. Consultez les disponibilités en direct.",
    url: "https://www.booking.com/searchresults.html?ss=Marrakech"
  },
  {
    id: "agadir-sejour",
    title: "Séjour détente à Agadir",
    destination: "Agadir",
    type: "Séjour",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=75",
    description: "Idées d'escapades balnéaires sur la côte atlantique pour un week-end ou une semaine.",
    url: "https://www.booking.com/searchresults.html?ss=Agadir"
  },
  {
    id: "paris-vol",
    title: "Vols vers Paris",
    destination: "Paris",
    type: "Vol",
    tier: "economique",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75",
    description: "Comparez les horaires et compagnies disponibles au départ du Maroc vers Paris.",
    url: "https://www.aviasales.com/"
  },
  {
    id: "marrakech-excursion",
    title: "Excursions & désert d’Agafay",
    destination: "Marrakech",
    type: "Excursion",
    tier: "premium",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=75",
    description: "Sorties guidées, visites culturelles et activités autour de Marrakech.",
    url: "https://www.getyourguide.com/marrakech-l208/"
  },
  {
    id: "tanger-hotel",
    title: "Escapade vue mer à Tanger",
    destination: "Tanger",
    type: "Hôtel",
    tier: "economique",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=75",
    description: "Découvrez les quartiers proches de la corniche et de la kasbah.",
    url: "https://www.booking.com/searchresults.html?ss=Tangier"
  }
];

const TIER_LABELS = {
  economique: "Économique",
  confort: "Confort",
  premium: "Premium"
};

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_SETTINGS_KEY)) || { aid: "", marker: "612670" };
  } catch {
    return { aid: "", marker: "612670" };
  }
}

function loadOffers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_OFFERS_KEY));
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_OFFERS;
  } catch {
    return DEFAULT_OFFERS;
  }
}

let settings = loadSettings();
let offers = loadOffers();

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const typeSelect = document.getElementById("type");
const budgetSelect = document.getElementById("budget");
const departInput = document.getElementById("date-depart");
const retourInput = document.getElementById("date-retour");
const tabs = document.querySelectorAll(".tab");
const aiInput = document.getElementById("ai-prompt");
const aiBtn = document.getElementById("ai-btn");
const aiFeedback = document.getElementById("ai-feedback");
const resetBtn = document.getElementById("reset-btn");

// Admin DOM
const adminModal = document.getElementById("admin-modal");
const openAdminBtn = document.getElementById("open-admin-btn");
const closeAdminBtn = document.getElementById("close-admin-btn");
const adminBackdrop = document.getElementById("admin-backdrop");
const aidInput = document.getElementById("booking-aid");
const markerInput = document.getElementById("tp-marker");
const saveSettingsBtn = document.getElementById("save-settings-btn");
const offerForm = document.getElementById("offer-form");
const offerIdInput = document.getElementById("offer-id");
const offerTitleInput = document.getElementById("offer-title");
const offerDestInput = document.getElementById("offer-dest");
const offerTypeInput = document.getElementById("offer-type");
const offerTierInput = document.getElementById("offer-tier");
const offerImageInput = document.getElementById("offer-image");
const offerUrlInput = document.getElementById("offer-url");
const offerDescInput = document.getElementById("offer-desc");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const adminOffersList = document.getElementById("admin-offers-list");
const exportJsonBtn = document.getElementById("export-json-btn");
const importJsonInput = document.getElementById("import-json-input");
const resetDefaultsBtn = document.getElementById("reset-defaults-btn");

function buildPartnerUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes("booking.com") && settings.aid) {
      url.searchParams.set("aid", settings.aid.trim());
      if (departInput.value) url.searchParams.set("checkin", departInput.value);
      if (retourInput.value) url.searchParams.set("checkout", retourInput.value);
    }
    if (settings.marker && (url.hostname.includes("aviasales") || url.hostname.includes("travelpayouts"))) {
      url.searchParams.set("marker", settings.marker.trim());
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

function syncTabs(selectedType) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.type === selectedType;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

function renderOffers() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedType = typeSelect.value;
  const selectedTier = budgetSelect.value;

  const filtered = offers.filter((offer) => {
    const matchText =
      !query ||
      offer.title.toLowerCase().includes(query) ||
      offer.destination.toLowerCase().includes(query) ||
      offer.description.toLowerCase().includes(query);
    const matchType = !selectedType || offer.type === selectedType;
    const matchTier = !selectedTier || offer.tier === selectedTier;
    return matchText && matchType && matchTier;
  });

  count.textContent = `${filtered.length} suggestion${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">Aucune offre ne correspond à ces filtres. Essayez une autre destination ou réinitialisez.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((offer) => {
      const partnerUrl = buildPartnerUrl(offer.url);
      return `
      <article class="card">
        <img class="card-img" src="${offer.image}" alt="${offer.title}" loading="lazy">
        <div class="card-body">
          <div class="card-meta">
            <span>${offer.type}</span>
            <span>${TIER_LABELS[offer.tier] || offer.tier}</span>
          </div>
          <h3>${offer.title}</h3>
          <p>${offer.description}</p>
          <a class="card-cta" href="${partnerUrl}" target="_blank" rel="noopener sponsored">
            Voir les disponibilités →
          </a>
        </div>
      </article>
    `;
    })
    .join("");
}

function saveOffers() {
  localStorage.setItem(STORAGE_OFFERS_KEY, JSON.stringify(offers));
}

function renderAdminList() {
  adminOffersList.innerHTML = offers
    .map(
      (offer) => `
      <div class="admin-offer-row">
        <div>
          <strong>${offer.title}</strong>
          <div class="muted">${offer.destination} · ${offer.type}</div>
        </div>
        <div class="admin-actions">
          <button type="button" class="btn-reset" data-edit="${offer.id}">Modifier</button>
          <button type="button" class="btn-reset" data-delete="${offer.id}">Supprimer</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openAdmin() {
  aidInput.value = settings.aid || "";
  markerInput.value = settings.marker || "612670";
  renderAdminList();
  adminModal.hidden = false;
}

function closeAdmin() {
  adminModal.hidden = true;
}

openAdminBtn.addEventListener("click", openAdmin);
closeAdminBtn.addEventListener("click", closeAdmin);
adminBackdrop.addEventListener("click", closeAdmin);

saveSettingsBtn.addEventListener("click", () => {
  settings = {
    aid: aidInput.value.trim(),
    marker: markerInput.value.trim() || "612670"
  };
  localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
  renderOffers();
  alert("Identifiants enregistrés.");
});

offerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = offerIdInput.value || `offer-${Date.now()}`;
  const newOffer = {
    id,
    title: offerTitleInput.value.trim(),
    destination: offerDestInput.value.trim(),
    type: offerTypeInput.value,
    tier: offerTierInput.value,
    image: offerImageInput.value.trim(),
    url: offerUrlInput.value.trim(),
    description: offerDescInput.value.trim()
  };

  const idx = offers.findIndex((o) => o.id === id);
  if (idx >= 0) offers[idx] = newOffer;
  else offers.unshift(newOffer);

  saveOffers();
  offerForm.reset();
  offerIdInput.value = "";
  renderAdminList();
  renderOffers();
});

cancelEditBtn.addEventListener("click", () => {
  offerForm.reset();
  offerIdInput.value = "";
});

adminOffersList.addEventListener("click", (e) => {
  const editId = e.target.dataset.edit;
  const deleteId = e.target.dataset.delete;

  if (editId) {
    const offer = offers.find((o) => o.id === editId);
    if (!offer) return;
    offerIdInput.value = offer.id;
    offerTitleInput.value = offer.title;
    offerDestInput.value = offer.destination;
    offerTypeInput.value = offer.type;
    offerTierInput.value = offer.tier;
    offerImageInput.value = offer.image;
    offerUrlInput.value = offer.url;
    offerDescInput.value = offer.description;
  }

  if (deleteId) {
    offers = offers.filter((o) => o.id !== deleteId);
    saveOffers();
    renderAdminList();
    renderOffers();
  }
});

exportJsonBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ settings, offers }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "escale-maroc-offers.json";
  a.click();
});

importJsonInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (Array.isArray(data.offers)) {
        offers = data.offers;
        saveOffers();
      }
      if (data.settings) {
        settings = data.settings;
        localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
      }
      renderAdminList();
      renderOffers();
      alert("Import réussi.");
    } catch {
      alert("Fichier JSON invalide.");
    }
  };
  reader.readAsText(file);
});

resetDefaultsBtn.addEventListener("click", () => {
  offers = [...DEFAULT_OFFERS];
  saveOffers();
  renderAdminList();
  renderOffers();
});

// Validation des dates (retour >= départ)
departInput.addEventListener("change", () => {
  if (departInput.value) {
    retourInput.min = departInput.value;
    if (retourInput.value && retourInput.value < departInput.value) {
      retourInput.value = departInput.value;
    }
  }
  renderOffers();
});
retourInput.addEventListener("change", renderOffers);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    typeSelect.value = tab.dataset.type;
    syncTabs(typeSelect.value);
    renderOffers();
  });
});

typeSelect.addEventListener("change", () => {
  syncTabs(typeSelect.value);
  renderOffers();
});

searchInput.addEventListener("input", renderOffers);
budgetSelect.addEventListener("change", renderOffers);

aiBtn.addEventListener("click", () => {
  const prompt = aiInput.value.trim().toLowerCase();
  if (!prompt) {
    aiFeedback.textContent = "Entrez une destination ou un type de voyage (ex. « hôtel Agadir »).";
    return;
  }

  if (prompt.includes("vol")) typeSelect.value = "Vol";
  else if (prompt.includes("hôtel") || prompt.includes("hotel") || prompt.includes("riad")) typeSelect.value = "Hôtel";
  else if (prompt.includes("séjour") || prompt.includes("sejour")) typeSelect.value = "Séjour";
  else if (prompt.includes("excursion") || prompt.includes("activité") || prompt.includes("tour")) typeSelect.value = "Excursion";
  else typeSelect.value = "";

  const knownCities = ["marrakech", "agadir", "tanger", "paris"];
  const foundCity = knownCities.find((city) => prompt.includes(city));
  searchInput.value = foundCity || "";

  syncTabs(typeSelect.value);
  aiFeedback.textContent = `Filtres appliqués pour : « ${aiInput.value.trim()} »`;
  renderOffers();
});

document.querySelectorAll(".dest-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.dataset.dest;
    renderOffers();
    document.getElementById("offres").scrollIntoView({ behavior: "smooth" });
  });
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  typeSelect.value = "";
  budgetSelect.value = "";
  departInput.value = "";
  retourInput.value = "";
  aiInput.value = "";
  aiFeedback.textContent = "";
  syncTabs("");
  renderOffers();
});

renderOffers();