/* =====================================================
   RÉGLAGES DE LA SOIRÉE « QUI SONT LES ARNAQUEUSES ? »
   Un seul fichier à remplir : la page de vente, la page
   de paiement et la page merci se mettent à jour toutes seules.
   Laisse null tant que ce n'est pas décidé : la page affiche
   alors un encart orange [À COMPLÉTER].
   ===================================================== */
window.SOIREE = {
  // Date affichée en toutes lettres, ex. "jeudi 15 janvier à 20 h"
  dateTexte: null,
  // La même date au format machine, pour le bouton « Ajouter à mon agenda », ex. "2027-01-15T20:00:00"
  dateISO: null,
  // Durée, ex. "1 h 30" (texte) et 90 (minutes, pour l'agenda)
  dureeTexte: null,
  dureeMinutes: null,
  // Prix en euros, ex. 17 (ou 0 si c'est gratuit)
  prix: null,
  // Nombre de places, ex. 12
  places: 15,

  // TUNNEL FICTIF : aucun vrai paiement. Le bouton de la page paiement mène directement à la page merci.
  // Le jour où tu veux le brancher pour de vrai, il faudra un « Buy Button » Stripe (on le fera ensemble).
  simulation: true,

  // Lien de la visio (Zoom, Meet...) : il n'apparaît QUE sur la page merci, après paiement
  lienVisio: null,


  // Conversation Instagram directe avec @leoni.bizbar
  lienInsta: "https://ig.me/m/leoni.bizbar"
};

/* ---------- ne pas toucher en dessous ---------- */
(function () {
  const S = window.SOIREE;
  const eur = n => n === 0 ? "offerte" : (Number.isInteger(n) ? n : n.toFixed(2).replace(".", ",")) + " €";
  const VAL = {
    date: S.dateTexte,
    duree: S.dureeTexte,
    prix: S.prix === null ? null : eur(S.prix),
    places: S.places === null ? null : S.places + " entrepreneuses, pas une de plus"
  };
  const LBL = { date: "date", duree: "durée", prix: "prix", places: "nombre de places" };
  window.SOIREE_VAL = VAL;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-cfg]").forEach(el => {
      const k = el.dataset.cfg, v = VAL[k];
      if (v) el.textContent = v;
      else el.innerHTML = '<span class="tbc">[À COMPLÉTER : ' + LBL[k] + "]</span>";
    });
  });
})();
