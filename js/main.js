// Remplace les URLs partenaires par tes vrais liens d'affiliation / Travelpayouts.
const OFFERS = [
  {
    id: "marrakech-hotel",
    title: "Riads & Hôtels à Marrakech",
    destination: "Marrakech",
    type: "Hôtel",
    tier: "confort",
    tierLabel: "Confort",
    description: "Sélection d'hébergements en médina et en zone touristique. Consultez les disponibilités en direct.",
    url: "#partenaire-hotel-marrakech"
  },
  {
    id: "agadir-sejour",
    title: "Séjour détente à Agadir",
    destination: "Agadir",
    type: "Séjour",
    tier: "confort",
    tierLabel: "Confort",
    description: "Idées d'escapades balnéaires sur la côte atlantique pour un week-end ou une semaine.",
    url: "#partenaire-sejour-agadir"
  },
  {
    id: "paris-vol",
    title: "Vols vers Paris",
    destination: "Paris",
    type: "Vol",
    tier: "economique",
    tierLabel: "Économique",
    description: "Comparez les horaires et compagnies disponibles au départ du Maroc vers Paris.",
    url: "#partenaire-vol-paris"
  },
  {
    id: "marrakech-excursion",
    title: "Excursions & désert d’Agafay",
    destination: "Marrakech",
    type: "Excursion",
    tier: "premium",
    tierLabel: "Premium",
    description: "Sorties guidées, visites culturelles et activités autour de Marrakech.",
    url: "#partenaire-excursion-marrakech"
  },
  {
    id: "tanger-hotel",
    title: "Escapade vue mer à Tanger",
    destination: "Tanger",
    type: "Hôtel",
    tier: "economique",
    tierLabel: "Économique",
    description: "Découvrez les quartiers proches de la corniche et de la kasbah.",
    url: "#partenaire-hotel-tanger"
  }
];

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

  const filtered = OFFERS.filter((offer) => {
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
    .map(
      (offer) => `
      <article class="card">
        <div class="card-meta">
          <span>${offer.type}</span>
          <span>${offer.tierLabel}</span>
        </div>
        <h3>${offer.title}</h3>
        <p>${offer.description}</p>
        <a class="card-cta" href="${offer.url}" target="_blank" rel="noopener sponsored">
          Voir les disponibilités →
        </a>
      </article>
    `
    )
    .join("");
}

// Validation des dates (retour >= départ)
departInput.addEventListener("change", () => {
  if (departInput.value) {
    retourInput.min = departInput.value;
    if (retourInput.value && retourInput.value < departInput.value) {
      retourInput.value = departInput.value;
    }
  }
});

// Événements onglets & filtres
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

// Recherche rapide par mot-clé ("IA")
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
  searchInput.value = foundCity ? foundCity : "";

  syncTabs(typeSelect.value);
  aiFeedback.textContent = `Filtres appliqués pour : « ${aiInput.value.trim()} »`;
  renderOffers();
});

// Cartes Destinations populaires
document.querySelectorAll(".dest-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.dataset.dest;
    renderOffers();
    document.getElementById("offres").scrollIntoView({ behavior: "smooth" });
  });
});

// Réinitialiser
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