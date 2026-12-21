const STORAGE_KEYS = {
  offers: "escale_maroc_offers_v1",
  settings: "escale_maroc_settings_v1",
  lang: "escale_maroc_lang_v1"
};

const DEFAULT_SETTINGS = {
  bookingAid: "",
  tpMarker: "612670"
};

const DEFAULT_OFFERS = [
  {
    id: "marrakech-riad",
    title: "Riad & séjour Médina",
    dest: "Marrakech",
    type: "Hôtel",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=800&q=75",
    url: "https://www.booking.com/searchresults.html?ss=Marrakech",
    desc: "Séjour au cœur de la ville ocre avec accès rapide aux souks et jardins."
  },
  {
    id: "agadir-resort",
    title: "Escapade balnéaire & détente",
    dest: "Agadir",
    type: "Séjour",
    tier: "economique",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=75",
    url: "https://www.booking.com/searchresults.html?ss=Agadir",
    desc: "Profitez du littoral atlantique, du soleil et d'options flexibles."
  },
  {
    id: "tanger-city",
    title: "Découverte du Détroit",
    dest: "Tanger",
    type: "Excursion",
    tier: "confort",
    image: "https://images.unsplash.com/photo-1553899015-5c9b8f38f8f5?auto=format&fit=crop&w=800&q=75",
    url: "https://www.booking.com/searchresults.html?ss=Tangier",
    desc: "Kasbah, cap Spartel et sorties culturelles sur la côte nord."
  },
  {
    id: "paris-vol",
    title: "Vol aller-retour & city-break",
    dest: "Paris",
    type: "Vol",
    tier: "premium",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=75",
    url: "https://www.aviasales.com/",
    desc: "Comparez les liaisons directes et correspondances vers la capitale."
  }
];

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
    "opt.all_types": "Tous les types",
    "opt.hotel": "Hôtels",
    "opt.flight": "Vols",
    "opt.stay": "Séjours",
    "opt.tour": "Excursions",
    "filter.budget": "Gamme indicative",
    "opt.all_tiers": "Toutes gammes",
    "tier.economique": "Économique",
    "tier.confort": "Confort",
    "tier.premium": "Premium",
    "filter.reset": "Réinitialiser",
    "tp.title": "Activités & idées en direct",
    "offers.title": "Sélection d’offres & idées",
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
    "legal.title": "Mentions légales, Confidentialité & CGU",
    "legal.disclosure.title": "Déclaration d’affiliation",
    "legal.disclosure.p1": "Escale Maroc est un comparateur et guide de voyage indépendant. Certains liens et widgets présents sur ce site sont affiliés (notamment via Travelpayouts, marker 612670, ainsi que des partenaires hôteliers, aériens et d’activités). Si vous réservez via ces liens, Escale Maroc peut percevoir une commission, sans frais supplémentaires pour vous.",
    "legal.privacy.title": "Politique de confidentialité (Privacy Policy)",
    "legal.privacy.p1": "<strong>Éditeur & Contact :</strong> Escale Maroc — Contact : contact@Escale-Maroc.ma. Hébergement : Cloudflare Workers / Pages.",
    "legal.privacy.p2": "<strong>Stockage local (localStorage) :</strong> Ce site utilise le stockage local de votre navigateur pour mémoriser votre préférence de langue (FR/EN) ainsi que vos paramètres et offres dans l’espace Admin.",
    "legal.privacy.p3": "<strong>Scripts & cookies tiers :</strong> Le site charge des scripts partenaires Travelpayouts (emrldtp.com / tpscr.com) pour le suivi d’affiliation et la mesure technique des clics/conversions. Les réservations se font sur des sites tiers soumis à leurs propres politiques de confidentialité.",
    "legal.privacy.p4": "<strong>Formulaire & droits :</strong> Les messages envoyés servent uniquement à répondre à votre demande. Vous pouvez demander l’accès, la rectification ou la suppression de vos données à contact@Escale-Maroc.ma.",
    "legal.terms.title": "Conditions d’utilisation (Terms of Service)",
    "legal.terms.p1": "<strong>Nature du service :</strong> Escale Maroc n’est pas une agence de voyage et ne vend pas directement de billets, d’hébergements ou d’excursions.",
    "legal.terms.p2": "<strong>Réservations & responsabilité :</strong> Tarifs, disponibilités, paiements, modifications et annulations relèvent exclusivement du partenaire sélectionné.",
    "legal.terms.p3": "<strong>Exactitude :</strong> Les descriptions, images et gammes tarifaires sont indicatives et susceptibles d’évoluer en temps réel.",
    "legal.terms.p4": "<strong>Propriété intellectuelle :</strong> Les contenus et la mise en page sont protégés ; toute extraction automatisée (scraping) ou usage abusif est interdit.",
    "contact.title": "Une question ?",
    "contact.sub": "Envoyez-nous un message ou écrivez à contact@Escale-Maroc.ma",
    "contact.name": "Votre nom",
    "contact.email": "Votre email",
    "contact.msg": "Votre message...",
    "contact.send": "Envoyer",
    "footer.text": "Escale Maroc est un comparateur. Les réservations se font sur les sites partenaires. Certains liens sont des liens d’affiliation.",
    "footer.faq": "Transparence & affiliation",
    "footer.legal": "Mentions légales",
    "cta.book": "Voir les disponibilités",
    "count.one": "1 offre trouvée",
    "count.many": "{n} offres trouvées"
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
    "ai.placeholder": "e.g. \"Hotel in Agadir\", \"Flight to Paris\", or \"Marrakech tour\"",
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
    "opt.all_types": "All categories",
    "opt.hotel": "Hotels",
    "opt.flight": "Flights",
    "opt.stay": "Stays",
    "opt.tour": "Tours",
    "filter.budget": "Budget tier",
    "opt.all_tiers": "All tiers",
    "tier.economique": "Budget",
    "tier.confort": "Comfort",
    "tier.premium": "Premium",
    "filter.reset": "Reset",
    "tp.title": "Live Activities & Ideas",
    "offers.title": "Curated Deals & Ideas",
    "dest.title": "Popular Destinations",
    "dest.marrakech": "Riads, souks & day trips",
    "dest.agadir": "Beaches & relaxed stays",
    "dest.tanger": "Strait views & getaways",
    "dest.paris": "Flights & city breaks",
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "Do I pay directly on Escale Maroc?",
    "faq.a1": "No. Escale Maroc is a comparison and discovery site. Clicking an offer redirects you to an official partner site to check live availability and book.",
    "faq.q2": "Are displayed prices guaranteed?",
    "faq.a2": "Availability and prices change in real time on partner platforms. Click \"Check availability\" to view the exact rate.",
    "faq.q3": "Does this site use affiliate links?",
    "faq.a3": "Yes. Some links may earn Escale Maroc a small commission if you book through a partner, at no extra cost to you.",
    "legal.title": "Legal Notice, Privacy Policy & Terms",
    "legal.disclosure.title": "Affiliate Disclosure",
    "legal.disclosure.p1": "Escale Maroc is an independent travel comparison site and guide. Some links and widgets on this site are affiliate links (including Travelpayouts, marker 612670, as well as hotel, flight, and activity partners). If you book through these links, Escale Maroc may earn a commission at no extra cost to you.",
    "legal.privacy.title": "Privacy Policy",
    "legal.privacy.p1": "<strong>Publisher & Contact:</strong> Escale Maroc — Contact: contact@Escale-Maroc.ma. Hosting: Cloudflare Workers / Pages.",
    "legal.privacy.p2": "<strong>Local Storage (localStorage):</strong> This site uses your browser’s local storage to remember your language preference (FR/EN) as well as Admin settings and offers.",
    "legal.privacy.p3": "<strong>Third-party scripts & cookies:</strong> The site loads Travelpayouts partner scripts (emrldtp.com / tpscr.com) for affiliate tracking and technical click/conversion measurement. Bookings occur on third-party sites governed by their own privacy policies.",
    "legal.privacy.p4": "<strong>Contact form & rights:</strong> Submitted messages are used solely to reply to your inquiry. You may request access, correction, or deletion at contact@Escale-Maroc.ma.",
    "legal.terms.title": "Terms of Service",
    "legal.terms.p1": "<strong>Nature of service:</strong> Escale Maroc is not a travel agency and does not directly sell flights, stays, or tours.",
    "legal.terms.p2": "<strong>Bookings & liability:</strong> Pricing, availability, payments, changes, and cancellations are handled exclusively by the selected partner.",
    "legal.terms.p3": "<strong>Accuracy:</strong> Descriptions, photos, and budget tiers are indicative and may change in real time.",
    "legal.terms.p4": "<strong>Intellectual property:</strong> Content and layout are protected; automated scraping or abusive use is prohibited.",
    "contact.title": "Have a question?",
    "contact.sub": "Send us a message or email contact@Escale-Maroc.ma",
    "contact.name": "Your name",
    "contact.email": "Your email",
    "contact.msg": "Your message...",
    "contact.send": "Send",
    "footer.text": "Escale Maroc is a comparison site. Bookings take place on partner websites. Some links are affiliate links.",
    "footer.faq": "Transparency & affiliate",
    "footer.legal": "Legal notice",
    "cta.book": "Check availability",
    "count.one": "1 deal found",
    "count.many": "{n} deals found"
  }
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

let state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "fr",
  settings: { ...DEFAULT_SETTINGS, ...loadJSON(STORAGE_KEYS.settings, {}) },
  offers: loadJSON(STORAGE_KEYS.offers, DEFAULT_OFFERS),
  type: "",
  dest: "",
  tier: "",
  depart: "",
  retour: ""
};

function buildAffiliateUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.toLowerCase();
    const marker = (state.settings.tpMarker || "").trim();
    const aid = (state.settings.bookingAid || "").trim();

    if (host.includes("booking.com") && aid && !url.searchParams.has("aid")) {
      url.searchParams.set("aid", aid);
    }
    if (marker && !url.searchParams.has("marker")) {
      url.searchParams.set("marker", marker);
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "fr";
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  document.documentElement.lang = state.lang;

  const dict = I18N[state.lang] || I18N.fr;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = dict[key];
    if (val === undefined) return;
    if (key.startsWith("legal.")) el.innerHTML = val;
    else el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  renderOffers();
}

function tierLabel(tier) {
  const dict = I18N[state.lang] || I18N.fr;
  return dict[`tier.${tier}`] || tier;
}

function renderOffers() {
  const grid = document.getElementById("grid");
  const countEl = document.getElementById("count");
  if (!grid) return;

  const query = state.dest.trim().toLowerCase();
  const filtered = state.offers.filter((offer) => {
    const matchType = !state.type || offer.type === state.type;
    const matchTier = !state.tier || offer.tier === state.tier;
    const matchDest =
      !query ||
      offer.dest.toLowerCase().includes(query) ||
      offer.title.toLowerCase().includes(query) ||
      offer.desc.toLowerCase().includes(query);
    return matchType && matchTier && matchDest;
  });

  const dict = I18N[state.lang] || I18N.fr;
  if (countEl) {
    countEl.textContent =
      filtered.length === 1
        ? dict["count.one"]
        : dict["count.many"].replace("{n}", String(filtered.length));
  }

  grid.innerHTML = filtered
    .map((offer) => {
      const href = buildAffiliateUrl(offer.url);
      return `
        <article class="card">
          <img class="card-img" src="${offer.image}" alt="${offer.title}" loading="lazy">
          <div class="card-body">
            <div class="card-meta">
              <span>${offer.type}</span>
              <span>${tierLabel(offer.tier)}</span>
            </div>
            <h3>${offer.title}</h3>
            <p>${offer.desc}</p>
            <a class="card-cta" href="${href}" target="_blank" rel="noopener sponsored">${dict["cta.book"]}</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function runAiSearch() {
  const input = document.getElementById("ai-prompt");
  const feedback = document.getElementById("ai-feedback");
  if (!input) return;

  const text = input.value.trim().toLowerCase();
  if (!text) return;

  if (text.includes("vol") || text.includes("flight")) state.type = "Vol";
  else if (text.includes("hôtel") || text.includes("hotel") || text.includes("riad")) state.type = "Hôtel";
  else if (text.includes("séjour") || text.includes("stay")) state.type = "Séjour";
  else if (text.includes("excursion") || text.includes("tour")) state.type = "Excursion";

  const cities = ["marrakech", "agadir", "tanger", "tangier", "paris", "casablanca"];
  const foundCity = cities.find((c) => text.includes(c));
  if (foundCity) {
    state.dest = foundCity === "tangier" ? "Tanger" : foundCity[0].toUpperCase() + foundCity.slice(1);
    document.getElementById("search").value = state.dest;
  }

  syncFilterControls();
  renderOffers();
  if (feedback) {
    feedback.textContent =
      state.lang === "en"
        ? `Filters updated for "${input.value.trim()}".`
        : `Filtres mis à jour pour « ${input.value.trim()} ».`;
  }
}

function syncFilterControls() {
  document.getElementById("type").value = state.type;
  document.getElementById("budget").value = state.tier;
  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.type === state.type;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

/* Admin Modal */
function renderAdminList() {
  const list = document.getElementById("admin-offers-list");
  if (!list) return;

  list.innerHTML = state.offers
    .map(
      (o) => `
        <div class="admin-offer-row">
          <div>
            <strong>${o.title}</strong> <span class="muted">(${o.dest} · ${o.type})</span>
          </div>
          <div class="admin-actions">
            <button type="button" class="btn-reset" data-edit="${o.id}">Modifier</button>
            <button type="button" class="btn-reset" data-del="${o.id}">Supprimer</button>
          </div>
        </div>
      `
    )
    .join("");
}

function openAdmin() {
  const modal = document.getElementById("admin-modal");
  if (!modal) return;
  document.getElementById("booking-aid").value = state.settings.bookingAid || "";
  document.getElementById("tp-marker").value = state.settings.tpMarker || "";
  renderAdminList();
  modal.hidden = false;
}

function closeAdmin() {
  const modal = document.getElementById("admin-modal");
  if (modal) modal.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.type = tab.dataset.type || "";
      syncFilterControls();
      renderOffers();
    });
  });

  document.getElementById("search")?.addEventListener("input", (e) => {
    state.dest = e.target.value;
    renderOffers();
  });

  document.getElementById("type")?.addEventListener("change", (e) => {
    state.type = e.target.value;
    syncFilterControls();
    renderOffers();
  });

  document.getElementById("budget")?.addEventListener("change", (e) => {
    state.tier = e.target.value;
    renderOffers();
  });

  document.getElementById("reset-btn")?.addEventListener("click", () => {
    state.type = "";
    state.dest = "";
    state.tier = "";
    state.depart = "";
    state.retour = "";
    document.getElementById("search").value = "";
    document.getElementById("date-depart").value = "";
    document.getElementById("date-retour").value = "";
    document.getElementById("ai-prompt").value = "";
    document.getElementById("ai-feedback").textContent = "";
    syncFilterControls();
    renderOffers();
  });

  document.getElementById("ai-btn")?.addEventListener("click", runAiSearch);
  document.getElementById("ai-prompt")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runAiSearch();
  });

  document.querySelectorAll(".dest-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.dest = card.dataset.dest || "";
      document.getElementById("search").value = state.dest;
      renderOffers();
      document.getElementById("offres")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Admin events
  document.getElementById("open-admin-btn")?.addEventListener("click", openAdmin);
  document.getElementById("close-admin-btn")?.addEventListener("click", closeAdmin);
  document.getElementById("admin-backdrop")?.addEventListener("click", closeAdmin);

  document.getElementById("save-settings-btn")?.addEventListener("click", () => {
    state.settings.bookingAid = document.getElementById("booking-aid").value.trim();
    state.settings.tpMarker = document.getElementById("tp-marker").value.trim();
    saveJSON(STORAGE_KEYS.settings, state.settings);
    renderOffers();
    alert("IDs enregistrés.");
  });

  document.getElementById("offer-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const idField = document.getElementById("offer-id");
    const offer = {
      id: idField.value || `offer-${Date.now()}`,
      title: document.getElementById("offer-title").value.trim(),
      dest: document.getElementById("offer-dest").value.trim(),
      type: document.getElementById("offer-type").value,
      tier: document.getElementById("offer-tier").value,
      image: document.getElementById("offer-image").value.trim(),
      url: document.getElementById("offer-url").value.trim(),
      desc: document.getElementById("offer-desc").value.trim()
    };

    const idx = state.offers.findIndex((o) => o.id === offer.id);
    if (idx >= 0) state.offers[idx] = offer;
    else state.offers.unshift(offer);

    saveJSON(STORAGE_KEYS.offers, state.offers);
    e.target.reset();
    idField.value = "";
    renderAdminList();
    renderOffers();
  });

  document.getElementById("cancel-edit-btn")?.addEventListener("click", () => {
    document.getElementById("offer-form")?.reset();
    document.getElementById("offer-id").value = "";
  });

  document.getElementById("admin-offers-list")?.addEventListener("click", (e) => {
    const editId = e.target.dataset.edit;
    const delId = e.target.dataset.del;

    if (editId) {
      const offer = state.offers.find((o) => o.id === editId);
      if (!offer) return;
      document.getElementById("offer-id").value = offer.id;
      document.getElementById("offer-title").value = offer.title;
      document.getElementById("offer-dest").value = offer.dest;
      document.getElementById("offer-type").value = offer.type;
      document.getElementById("offer-tier").value = offer.tier;
      document.getElementById("offer-image").value = offer.image;
      document.getElementById("offer-url").value = offer.url;
      document.getElementById("offer-desc").value = offer.desc;
    }

    if (delId) {
      state.offers = state.offers.filter((o) => o.id !== delId);
      saveJSON(STORAGE_KEYS.offers, state.offers);
      renderAdminList();
      renderOffers();
    }
  });

  document.getElementById("export-json-btn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.offers, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "escale-maroc-offers.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("import-json-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        if (Array.isArray(parsed)) {
          state.offers = parsed;
          saveJSON(STORAGE_KEYS.offers, state.offers);
          renderAdminList();
          renderOffers();
        }
      } catch {
        alert("Fichier JSON invalide.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-defaults-btn")?.addEventListener("click", () => {
    state.offers = [...DEFAULT_OFFERS];
    saveJSON(STORAGE_KEYS.offers, state.offers);
    renderAdminList();
    renderOffers();
  });

  applyLanguage(state.lang);
});