document.addEventListener("DOMContentLoaded", () => {
  const pages = [
    ["index.html", "Accueil"],
    ["mission.html", "Missions"],
    ["equipesderchrch.html", "Equipes de recherches"],
    ["projetderecherch.html", "Projet de recherche"],
    ["événement.html", "Événement"],
    ["contact.html", "Contact"]
  ];

  const header = document.getElementById("entete-fixe");
  const siteHeader = document.getElementById("site-header");
  if (!header) return;

  document.querySelectorAll("nav.menu-principal").forEach((nav) => nav.remove());

  header.innerHTML = `
    <div class="institutions">
      <span>MESRS</span>
      <span> | DGRDST</span>
      <span> | CERIST</span>
    </div>

    <div class="division-name">
      <h1>DRSD</h1>
      <p>Division Réseaux et Systèmes Distribués</p>
    </div>

    <div class="search-box">
      <label for="recherche">Rechercher</label>
      <input type="search" id="recherche" placeholder="Entrer mot clé">
    </div>

    <div class="logos">
      <a href="https://www.cerist.dz" target="_blank" rel="noopener noreferrer">
        <img src="logo/logo.png" class="logo-cerist" alt="Logo du CERIST" height="60">
      </a>
      <img src="resauxlogo.svg" class="logo-reseaux" alt="Logo des Réseaux" height="60">
    </div>
  `;

  const nav = document.createElement("nav");
  nav.className = "barre";
  nav.setAttribute("aria-label", "Navigation principale");
  nav.innerHTML = pages
    .map(([lien, nom]) => `<a href="${lien}">${nom}</a>`)
    .join("");

  header.insertAdjacentElement("afterend", nav);

  const ajuster = () => {
    if (siteHeader) {
      document.documentElement.style.scrollPaddingTop = `${siteHeader.offsetHeight}px`;
    }
  };

  ajuster();
  window.addEventListener("resize", ajuster);
});