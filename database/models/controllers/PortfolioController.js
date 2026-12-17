const Portfolio = require('../models/Portfolio');

// Contrôleur fidèle au Diagramme de séquence 5 : Recherche et consultation des portfolios (SCRUM-13)
class PortfolioController {
  static filtrerParCompetences(listePortfolios, filtreOptionnel) {
    const filtre = filtreOptionnel.trim().toLowerCase();
    return listePortfolios.filter(p =>
      p.competences.some(comp => comp.toLowerCase().includes(filtre))
    );
  }

  static rechercherPortfolios(req, res) {
    const { motCle = '', filtre = '' } = req.query;
    let listePortfolios = Portfolio.trouverPortfoliosPublies(motCle);

    if (filtre && filtre.trim() !== '') {
      listePortfolios = PortfolioController.filtrerParCompetences(listePortfolios, filtre);
    }

    if (listePortfolios.length === 0) {
      return res.status(200).json({
        succes: false,
        message: "Aucun portfolio ne correspond à votre recherche",
        portfolios: []
      });
    }

    return res.status(200).json({
      succes: true,
      portfolios: listePortfolios
    });
  }

  static chargerFicheDetaillee(req, res) {
    const ficheComplete = Portfolio.getFicheDetaillee(req.params.idPortfolio);
    if (!ficheComplete) {
      return res.status(404).json({ message: "Portfolio introuvable" });
    }
    return res.json(ficheComplete);
  }
}

module.exports = PortfolioController;
