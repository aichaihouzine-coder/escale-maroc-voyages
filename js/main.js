// 1) Les offres. Pour ajouter une offre, copie un bloc { ... } et change les valeurs.
//    "lien" = ton lien d'affiliation chez le partenaire (remplace TON_ID).
//    "image" = chemin vers une photo dans le dossier images/ (ex: "images/agadir.jpg"). Sinon, une couleur est affichée.
const offres = [
  { titre: "Riad avec patio à Marrakech", destination: "Marrakech", type: "Hôtel", prix: 650, unite: "/ nuit",
    description: "Riad dans la médina, petit-déjeuner inclus, à 5 min de Jemaa el-Fna.",
    image: "images/Marrakech.jpg", lien: "https://exemple-partenaire.com/marrakech?affid=TON_ID" },
  { titre: "Séjour all inclusive à Agadir", destination: "Agadir", type: "Séjour", prix: 2900, unite: "/ pers.",
    description: "4 nuits en all inclusive, piscine et accès direct à la plage.",
    image: "images/Agadir.jpg", lien: "https://exemple-partenaire.com/agadir?affid=TON_ID" },
  { titre: "Hôtel vue mer à Essaouira", destination: "Essaouira", type: "Hôtel", prix: 480, unite: "/ nuit",
    description: "Chambre double face à l'océan, à deux pas de la médina.",
    image: "images/Essaouira.jpg", lien: "https://exemple-partenaire.com/essaouira?affid=TON_ID" },
  { titre: "Week-end à Chefchaouen", destination: "Chefchaouen", type: "Séjour", prix: 1200, unite: "/ pers.",
    description: "2 nuits dans une maison d'hôtes, petit-déjeuner et balade guidée.",
    image: "images/Chefchaouen.jpg", lien: "https://exemple-partenaire.com/chefchaouen?affid=TON_ID" },
  { titre: "Vol Fès - Paris (CDG)", destination: "Paris", type: "Vol", prix: 640, unite: "aller simple",
    description: "Billet économique au départ de Fès-Saïss vers Paris Charles de Gaulle.",
    image: "images/paris.jpg", lien: "https://www.aviasales.com/search/FEZ2112PAR1" },
  { titre: "Tanger - Madrid", destination: "Madrid", type: "Vol", prix: 890, unite: "aller-retour",
    description: "Vol low-cost, idéal pour un city-break de 3 jours.",
    image: "images/madrid.jpg", lien: "https://exemple-partenaire.com/vol-madrid?affid=TON_ID" },
  { titre: "Escapade à Istanbul", destination: "Istanbul", type: "Séjour", prix: 5200, unite: "/ pers.",
    description: "Vol + 3 nuits en hôtel centre-ville, transferts inclus.",
    image: "images/istanbul.jpg", lien: "https://exemple-partenaire.com/istanbul?affid=TON_ID" },
  { titre: "Nuit dans le désert à Merzouga", destination: "Merzouga", type: "Séjour", prix: 950, unite: "/ pers.",
    description: "Camp berbère, balade en dromadaire, dîner et petit-déjeuner.",
    image: "images/merzouga.jpg", lien: "https://exemple-partenaire.com/merzouga?affid=TON_ID" }
];

// 2) Couleurs de secours quand il n'y a pas d'image
const couleurs = ["#1f6f8b", "#e09f1f", "#14213d", "#7a9e7e", "#b5651d", "#4a6fa5"];

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const search = document.getElementById("search");
const type = document.getElementById("type");
const budget = document.getElementById("budget");

function afficher() {
  const q = search.value.trim().toLowerCase();
  const filtrees = offres.filter(o =>
    (!q || o.destination.toLowerCase().includes(q) || o.titre.toLowerCase().includes(q)) &&
    (!type.value || o.type === type.value) &&
    (!budget.value || o.prix <= Number(budget.value))
  );

  count.textContent = filtrees.length + " offre(s) trouvée(s)";
  grid.innerHTML = "";

  if (filtrees.length === 0) {
    grid.textContent = "Aucune offre ne correspond. Essayez une autre destination ou un budget plus large.";
    return;
  }

  filtrees.forEach(o => {
    const i = offres.indexOf(o);
    const fond = o.image ? `url('${o.image}')` : couleurs[i % couleurs.length];
    const carte = document.createElement("article");
    carte.className = "card";
    carte.innerHTML = `
      <div class="img" style="background-image:${o.image ? fond : "none"};background-color:${o.image ? "transparent" : fond}"></div>
      <div class="body">
        <span class="tag">${o.type} · ${o.destination}</span>
        <h3>${o.titre}</h3>
        <p>${o.description}</p>
        <div class="price">${o.prix.toLocaleString("fr-FR")} DH <small>${o.unite}</small></div>
        <a class="btn" href="${o.lien}" target="_blank" rel="noopener sponsored">Voir l'offre</a>
      </div>`;
    grid.appendChild(carte);
  });
}

[search, type, budget].forEach(el => el.addEventListener("input", afficher));
afficher();
