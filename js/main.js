const STORAGE_OFFERS_KEY = "escale_maroc_offers_v1";
const STORAGE_SETTINGS_KEY = "escale_maroc_settings_v1";
const STORAGE_LANG_KEY = "escale_maroc_lang_v1";

const WL_BASE_URL = "https://escale-maroc-voyages.aicha-ihouzine.workers.dev";

const DEFAULT_OFFERS = [
  {
    id: "marrakech-hotel",
    title: "Riads & Hôtels à Marrakech",
    title_en: "Riads & Hotels in Marrakech",
    destination: "Marrakech",
    type: "Hôtel",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=900&q=75",
    description: "Sélection d'hébergements en médina et en zone touristique. Consultez les disponibilités en direct.",
    description_en: "Curated stays in the medina and resort area. Check live availability.",
    url: `${WL_BASE_URL}/hotels?city=Marrakech`
  },
  {
    id: "agadir-sejour",
    title: "Séjour détente à Agadir",
    title_en: "Relaxing stay in Agadir",
    destination: "Agadir",
    type: "Séjour",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=75",
    description: "Idées d'escapades balnéaires sur la côte atlantique pour un week-end ou une semaine.",
    description_en: "Beach getaway ideas on the Atlantic coast for a weekend or a full week.",
    url: `${WL_BASE_URL}/hotels?city=Agadir`
  },
  {
    id: "paris-vol",
    title: "Vols vers Paris",
    title_en: "Flights to Paris",
    destination: "Paris",
    type: "Vol",
    tier: "economique",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75",
    description: "Comparez les horaires et compagnies disponibles au départ du Maroc vers Paris.",
    description_en: "Compare schedules and airlines flying from Morocco to Paris.",
    url: `${WL_BASE_URL}/flights?destination=PAR`
  },
  {
    id: "marrakech-excursion",
    title: "Excursions & désert d’Agafay",
    title_en: "Tours & Agafay Desert",
    destination: "Marrakech",
    type: "Excursion",
    tier: "premium",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=75",
    description: "Sorties guidées, visites culturelles et activités autour de Marrakech.",
    description_en: "Guided trips, cultural visits, and activities around Marrakech.",
    url: "https://www.getyourguide.com/marrakech-l208/"
  },
  {
    id: "tanger-hotel",
    title: "Escapade vue mer à Tanger",
    title_en: "Sea-view getaway in Tangier",
    destination: "Tanger",
    type: "Hôtel",
    tier: "economique",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=75",
    description: "Découvrez les quartiers proches de la corniche et de la kasbah.",
    description_en: "Explore neighborhoods near the corniche and the kasbah.",
    url: `${WL_BASE_URL}/hotels?city=Tangier`
  }
];

const TIER_LABELS = {
  fr: { economique: "Économique", confort: "Confort", premium: "Premium" },
  en: { economique: "Budget", confort: "Comfort", premium: "Premium" }
};

const TYPE_LABELS = {
  fr: { Hôtel: "Hôtel", Vol: "Vol", Séjour: "Séjour", Excursion: "Excursion" },
  en: { Hôtel: "Hotel", Vol: "Flight", Séjour: "Stay", Excursion: "Tour" }
};

const I18N = {
  fr: {
    "meta.title": "Escale Maroc | Comparateur & Offres de voyage",
    "nav.offers": "Offres",
    "nav.destinations": "Destinations",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.admin": "Admin",
    "disclosure": "Escale Maroc est un comparateur indépendant. Les réservations sont finalisées directement sur les sites partenaires, sans frais supplémentaires pour vous.",
    "hero.badge": "Découverte & Comparaison de voyages",
    "hero.title": "Votre prochain voyage commence ici.",
    "hero.subtitle": "Explorez des idées de vols, hôtels, séjours et excursions au Maroc et à l’international.",
    "ai.placeholder": "Ex. : « Hôtel à Agadir », « Vol vers Paris » ou « Excursion Marrakech »",
    "ai.btn": "Recherche IA",
    "tab.all": "Tout",
    "tab.flight": "Vols",
    "tab.hotel": "Hôtels",
    "tab.stay": "Séjours",
    "tab.tour": "Excursions",
    "filter.dest": "Destination",
    "filter.dest_ph": "Ex : Agadir, Marrakech...",
    "filter.depart": "Départ",
    "filter.retour": "Retour",
    "filter.type": "Catégorie",
    "filter.budget": "Gamme indicative",
    "filter.reset": "Réinitialiser",
    "opt.all_types": "Tous les types",
    "opt.hotel": "Hôtels",
    "opt.flight": "Vols",
    "opt.stay": "Séjours",
    "opt.tour": "Excursions",
    "opt.all_tiers": "Toutes gammes",
    "tier.economique": "Économique",
    "tier.confort": "Confort",
    "tier.premium": "Premium",
    "offers.title": "Sélection d’offres & idées",
    "offers.cta": "Voir les disponibilités →",
    "offers.empty": "Aucune offre ne correspond à ces filtres. Essayez une autre destination ou réinitialisez.",
    "dest.title": "Destinations populaires",
    "dest.marrakech": "Riads, souks & excursions",
    "dest.agadir": "Plages & séjours détente",
    "dest.tanger": "Détroit & escapades",
    "dest.paris": "Vols & city-breaks",
    "faq.title": "Questions fréquentes",
    "faq.q1": "Est-ce que je paie directement sur Escale Maroc ?",
    "faq.a1": "Non. Escale Maroc est un site de comparaison et de découverte. Lorsque vous cliquez sur une offre, vous êtes redirigé vers un site partenaire officiel pour vérifier les disponibilités et réserver.",
    "faq.q2": "Les tarifs affichés sont-ils garantis ?",
    "faq.a2": "Les disponibilités et les prix évoluent en temps réel chez nos partenaires. Cliquez sur « Voir les disponibilités » pour consulter le tarif exact au moment de votre recherche.",
    "faq.q3": "Le site utilise-t-il des liens d’affiliation ?",
    "faq.a3": "Oui. Certains liens peuvent générer une petite commission pour Escale Maroc si vous réservez via un partenaire, sans aucun surcoût pour vous.",
    "legal.title": "Mentions légales & Affiliation",
    "legal.p1": "<strong>Éditeur :</strong> Escale Maroc — Plateforme éditoriale et comparateur de voyages indépendant. Contact : contact@Escale-Maroc.ma.",
    "legal.p2": "<strong>Affiliation :</strong> Escale Maroc participe à des programmes d’affiliation (notamment Travelpayouts et partenaires hôteliers/aériens). Les réservations, paiements, modifications et annulations s’effectuent exclusivement sur le site du partenaire sélectionné.",
    "legal.p3": "<strong>Données & cookies :</strong> Ce site utilise un stockage local pour vos préférences/gestionnaire et peut charger des scripts partenaires de mesure d’audience ou d’affiliation.",
    "contact.title": "Une question ?",
    "contact.sub": "Envoyez-nous un message ou écrivez à contact@Escale-Maroc.ma",
    "contact.name": "Votre nom",
    "contact.email": "Votre email",
    "contact.msg": "Votre message...",
    "contact.send": "Envoyer",
    "footer.text": "Escale Maroc est un comparateur. Les réservations se font sur les sites partenaires. Certains liens sont des liens d’affiliation.",
    "footer.faq": "Transparence & affiliation",
    "footer.legal": "Mentions légales"
  },
  en: {
    "meta.title": "Escale Maroc | Travel Comparison & Deals",
    "nav.offers": "Deals",
    "nav.destinations": "Destinations",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.admin": "Admin",
    "disclosure": "Escale Maroc is an independent travel comparison site. Bookings are completed directly on partner websites at no extra cost to you.",
    "hero.badge": "Travel Discovery & Comparison",
    "hero.title": "Your next trip starts here.",
    "hero.subtitle": "Explore flights, hotels, stays, and tours in Morocco and abroad.",
    "ai.placeholder": "e.g. “Hotel in Agadir”, “Flight to Paris”, or “Marrakech tour”",
    "ai.btn": "AI Search",
    "tab.all": "All",
    "tab.flight": "Flights",
    "tab.hotel": "Hotels",
    "tab.stay": "Stays",
    "tab.tour": "Tours",
    "filter.dest": "Destination",
    "filter.dest_ph": "e.g. Agadir, Marrakech...",
    "filter.depart": "Check-in",
    "filter.retour": "Check-out",
    "filter.type": "Category",
    "filter.budget": "Budget tier",
    "filter.reset": "Reset",
    "opt.all_types": "All categories",
    "opt.hotel": "Hotels",
    "opt.flight": "Flights",
    "opt.stay": "Stays",
    "opt.tour": "Tours",
    "opt.all_tiers": "All tiers",
    "tier.economique": "Budget",
    "tier.confort": "Comfort",
    "tier.premium": "Premium",
    "offers.title": "Featured deals & ideas",
    "offers.cta": "Check availability →",
    "offers.empty": "No offers match these filters. Try another destination or reset.",
    "dest.title": "Popular destinations",
    "dest.marrakech": "Riads, souks & tours",
    "dest.agadir": "Beaches & relaxing stays",
    "dest.tanger": "Strait & getaways",
    "dest.paris": "Flights & city breaks",
    "faq.title": "Frequently asked questions",
    "faq.q1": "Do I pay directly on Escale Maroc?",
    "faq.a1": "No. Escale Maroc is a comparison and discovery site. Clicking an offer redirects you to an official partner site to check availability and book.",
    "faq.q2": "Are displayed prices guaranteed?",
    "faq.a2": "Availability and prices change in real time with our partners. Click “Check availability” to see the exact rate for your dates.",
    "faq.q3": "Does this site use affiliate links?",
    "faq.a3": "Yes. Some links may earn Escale Maroc a small commission when you book through a partner, at no extra cost to you.",
    "legal.title": "Legal Notice & Affiliate Disclosure",
    "legal.p1": "<strong>Publisher:</strong> Escale Maroc — Independent travel editorial platform and comparator. Contact: contact@Escale-Maroc.ma.",
    "legal.p2": "<strong>Affiliate disclosure:</strong> Escale Maroc participates in affiliate programs (including Travelpayouts and hotel/flight partners). Bookings, payments, changes, and cancellations happen exclusively on the selected partner's site.",
    "legal.p3": "<strong>Data & cookies:</strong> This site uses local storage for preferences/admin tools and may load partner analytics or affiliate scripts.",
    "contact.title": "Have a question?",
    "contact.sub": "Send us a message or email contact@Escale-Maroc.ma",
    "contact.name": "Your name",
    "contact.email": "Your email",
    "contact.msg": "Your message...",
    "contact.send": "Send",
    "footer.text": "Escale Maroc is a comparator. Bookings are completed on partner sites. Some links are affiliate links.",
    "footer.faq": "Transparency & affiliate",
    "footer.legal": "Legal notice"
  }
};

function loadLang() {
  const saved = localStorage.getItem(STORAGE_LANG_KEY);
  return saved === "en" ? "en" : "fr";
}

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

let currentLang = loadLang();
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

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem(STORAGE_LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (key.startsWith("legal.p")) el.innerHTML = val;
    else el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  renderOffers();
}

function buildPartnerUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const wlHost = new URL(WL_BASE_URL).hostname;

    if (settings.marker && (url.hostname === wlHost || url.hostname.includes("aviasales") || url.hostname.includes("travelpayouts"))) {
      url.searchParams.set("marker", settings.marker.trim());
    }
    if (url.hostname.includes("booking.com") && settings.aid) {
      url.searchParams.set("aid", settings.aid.trim());
    }
    if (departInput.value) url.searchParams.set("checkin", departInput.value);
    if (retourInput.value) url.searchParams.set("checkout", retourInput.value);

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
    const title = currentLang === "en" && offer.title_en ? offer.title_en : offer.title;
    const desc = currentLang === "en" && offer.description_en ? offer.description_en : offer.description;
    const matchText =
      !query ||
      title.toLowerCase().includes(query) ||
      offer.destination.toLowerCase().includes(query) ||
      desc.toLowerCase().includes(query);
    const matchType = !selectedType || offer.type === selectedType;
    const matchTier = !selectedTier || offer.tier === selectedTier;
    return matchText && matchType && matchTier;
  });

  count.textContent =
    currentLang === "en"
      ? `${filtered.length} suggestion${filtered.length === 1 ? "" : "s"} shown`
      : `${filtered.length} suggestion${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">${t("offers.empty")}</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((offer) => {
      const partnerUrl = buildPartnerUrl(offer.url);
      const title = currentLang === "en" && offer.title_en ? offer.title_en : offer.title;
      const desc = currentLang === "en" && offer.description_en ? offer.description_en : offer.description;
      const typeLabel = (TYPE_LABELS[currentLang] && TYPE_LABELS[currentLang][offer.type]) || offer.type;
      const tierLabel = (TIER_LABELS[currentLang] && TIER_LABELS[currentLang][offer.tier]) || offer.tier;

      return `
      <article class="card">
        <img class="card-img" src="${offer.image}" alt="${title}" loading="lazy">
        <div class="card-body">
          <div class="card-meta">
            <span>${typeLabel}</span>
            <span>${tierLabel}</span>
          </div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <a class="card-cta" href="${partnerUrl}" target="_blank" rel="noopener sponsored">
            ${t("offers.cta")}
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

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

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
  alert(currentLang === "en" ? "IDs saved." : "Identifiants enregistrés.");
});

offerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = offerIdInput.value || `offer-${Date.now()}`;
  const existing = offers.find((o) => o.id === id);
  const newOffer = {
    id,
    title: offerTitleInput.value.trim(),
    title_en: existing ? existing.title_en : offerTitleInput.value.trim(),
    destination: offerDestInput.value.trim(),
    type: offerTypeInput.value,
    tier: offerTierInput.value,
    image: offerImageInput.value.trim(),
    url: offerUrlInput.value.trim(),
    description: offerDescInput.value.trim(),
    description_en: existing ? existing.description_en : offerDescInput.value.trim()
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
      alert(currentLang === "en" ? "Import successful." : "Import réussi.");
    } catch {
      alert(currentLang === "en" ? "Invalid JSON file." : "Fichier JSON invalide.");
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
  const raw = aiInput.value.trim();
  const prompt = raw.toLowerCase();
  if (!prompt) {
    aiFeedback.textContent =
      currentLang === "en"
        ? "Enter a destination or trip type (e.g. “Agadir hotel”)."
        : "Entrez une destination ou un type de voyage (ex. « hôtel Agadir »).";
    return;
  }

  if (prompt.includes("vol") || prompt.includes("flight")) typeSelect.value = "Vol";
  else if (prompt.includes("hôtel") || prompt.includes("hotel") || prompt.includes("riad")) typeSelect.value = "Hôtel";
  else if (prompt.includes("séjour") || prompt.includes("sejour") || prompt.includes("stay")) typeSelect.value = "Séjour";
  else if (prompt.includes("excursion") || prompt.includes("activité") || prompt.includes("tour")) typeSelect.value = "Excursion";
  else typeSelect.value = "";

  const knownCities = ["marrakech", "agadir", "tanger", "tangier", "paris"];
  const foundCity = knownCities.find((city) => prompt.includes(city));
  searchInput.value = foundCity === "tangier" ? "tanger" : foundCity || "";

  syncTabs(typeSelect.value);
  aiFeedback.textContent =
    currentLang === "en" ? `Filters applied for: “${raw}”` : `Filtres appliqués pour : « ${raw} »`;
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

applyLanguage(currentLang);