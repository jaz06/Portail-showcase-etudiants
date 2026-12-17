const db = require('../database/db');

// Classe Portfolio conforme au diagramme de classes et au diagramme de séquence 5
class Portfolio {
  constructor(etudiant) {
    this.id = db.portfolios.length + 1;
    this.etudiantId = etudiant.id;
    this.titre = `Portfolio de ${etudiant.prenom} ${etudiant.nom}`;
    this.biographie = `Étudiant(e) en ${etudiant.filiere} (Promotion ${etudiant.promotion})`;
    this.competences = ['JavaScript', 'HTML/CSS', 'Git'];
    this.estPublie = true;
    this.dateMiseAJour = new Date();
  }

  publier() {
    this.estPublie = true;
    this.dateMiseAJour = new Date();
  }

  masquer() {
    this.estPublie = false;
    this.dateMiseAJour = new Date();
  }

  static ajouterProjet(etudiantId, projetCree) {
    const portfolio = db.portfolios.find(p => p.etudiantId === Number(etudiantId));
    if (portfolio) {
      portfolio.estPublie = true;
      portfolio.dateMiseAJour = new Date();
      projetCree.portfolioId = portfolio.id;
    }
    return true;
  }

  // Diagramme de séquence 5 : trouverPortfoliosPublies(motCle)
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

  // Diagramme de séquence 5 : getFicheDetaillee(idPortfolio)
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
