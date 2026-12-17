const db = require('../database/db');

/**
 * Classe représentant le portfolio d'un étudiant dans la vitrine Showcase.
 * Implémente l'entité Portfolio du diagramme de classes et le Diagramme de séquence 5 (SCRUM-13).
 */
class Portfolio {
  /**
   * Initialise un nouveau portfolio lié à un étudiant lors de son inscription.
   * @param {Object} etudiant - Instance de l'étudiant propriétaire du portfolio.
   */
  constructor(etudiant) {
    this.id = db.portfolios.length + 1;
    this.etudiantId = etudiant.id;
    this.titre = `Portfolio de ${etudiant.prenom} ${etudiant.nom}`;
    this.biographie = `Étudiant(e) en ${etudiant.filiere} (Promotion ${etudiant.promotion})`;
    this.competences = ['JavaScript', 'HTML/CSS', 'Git'];
    this.estPublie = true;
    this.dateMiseAJour = new Date();
  }

  /**
   * Rend le portfolio visible publiquement dans la vitrine Showcase.
   */
  publier() {
    this.estPublie = true;
    this.dateMiseAJour = new Date();
  }

  /**
   * Passe le portfolio en mode privé pour le masquer de la recherche publique.
   */
  masquer() {
    this.estPublie = false;
    this.dateMiseAJour = new Date();
  }

  /**
   * Associe un projet nouvellement soumis au portfolio de l'étudiant et met à jour sa date.
   * Référence : Diagramme de séquence 3 (publierProjetDansPortfolio).
   * @param {number|string} etudiantId - Identifiant de l'étudiant auteur.
   * @param {Object} projetCree - Instance du projet à rattacher.
   * @returns {boolean} True une fois l'association effectuée.
   */
  static ajouterProjet(etudiantId, projetCree) {
    const portfolio = db.portfolios.find(p => p.etudiantId === Number(etudiantId));
    if (portfolio) {
      portfolio.estPublie = true;
      portfolio.dateMiseAJour = new Date();
      projetCree.portfolioId = portfolio.id;
    }
    return true;
  }

  /**
   * Recherche tous les portfolios publiés correspondant à un mot-clé (titre, biographie, compétences ou projets).
   * Référence : Diagramme de séquence 5 (trouverPortfoliosPublies).
   * @param {string} [motCle=''] - Terme de recherche saisi par l'employeur.
   * @returns {Array<Object>} Liste des portfolios publiés correspondants.
   */
  static trouverPortfoliosPublies(motCle = '') {
    const terme = motCle.trim().toLowerCase();
    return db.portfolios
      .filter(p => p.estPublie)
      .filter(p => {
        if (!terme) return true;
        const projetsLies = db.projets.filter(pr => pr.portfolioId === p.id);
        const matchTitre = p.titre.toLowerCase().includes(terme) || p.biographie.toLowerCase().includes(terme);
        const matchComp = p.competences.some(c => c.toLowerCase().includes(terme));
        const matchProjet = projetsLies.some(pr => pr.titre.toLowerCase().includes(terme) || pr.description.toLowerCase().includes(terme));
        return matchTitre || matchComp || matchProjet;
      });
  }

  /**
   * Construit la fiche complète d'un portfolio avec les informations de l'étudiant, ses projets et ses notes.
   * Référence : Diagramme de séquence 5 (getFicheDetaillee).
   * @param {number|string} idPortfolio - Identifiant unique du portfolio consulté.
   * @returns {Object|null} Objet agrégé (portfolio, etudiant, projets) ou null si introuvable.
   */
  static getFicheDetaillee(idPortfolio) {
    const portfolio = db.portfolios.find(p => p.id === Number(idPortfolio));
    if (!portfolio) return null;

    const etudiant = db.utilisateurs.find(u => u.id === portfolio.etudiantId);
    const projets = db.projets
      .filter(pr => pr.portfolioId === portfolio.id)
      .map(pr => ({
        ...pr,
        evaluations: db.evaluations.filter(ev => ev.projetId === pr.id)
      }));

    return {
      portfolio,
      etudiant: etudiant ? { nom: etudiant.nom, prenom: etudiant.prenom, filiere: etudiant.filiere } : null,
      projets
    };
  }
}

module.exports = Portfolio;
