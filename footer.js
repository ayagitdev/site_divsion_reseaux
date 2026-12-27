document.addEventListener("DOMContentLoaded", () => {
  const existingFooter = document.querySelector("footer.site-footer");
  if (existingFooter) return;

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="footer-contenu">
      <div class="footer-bloc">
        <h4>DRSD — CERIST</h4>
        <p>Division Réseaux et Systèmes Distribués</p>
        <p>MESRS | DGRDST | CERIST</p>
      </div>

      

    

    <div class="footer-bas">
      <p>&copy; ${new Date().getFullYear()} DRSD — CERIST. Tous droits réservés.</p>
    </div>
  `;

  document.body.appendChild(footer);
});