const Portfolio = require('../models/Portfolio');

/**
 * Contrôleur gérant la recherche et la consultation détaillée des portfolios dans la vitrine Showcase.
 * Implémente le Diagramme de séquence 5 (SCRUM-13).
 */
class PortfolioController {
  /**
   * Filtre une liste de portfolios en ne conservant que ceux qui possèdent la compétence demandée.
   * Référence : Diagramme de séquence 5 (filtrerParCompetences).
   * @param {Array<Object>} listePortfolios - Liste pré-filtrée des portfolios publiés.
   * @param {string} filtreOptionnel - Nom de la compétence ou technologie recherchée.
   * @returns {Array<Object>} Portfolios correspondant au filtre de compétence.
   */
  static filtrerParCompetences(listePortfolios, filtreOptionnel) {
    const filtre = filtreOptionnel.trim().toLowerCase();
    return listePortfolios.filter(p =>
      p.competences.some(comp => comp.toLowerCase().includes(filtre))
    );
  }

  /**
   * Traite la requête de recherche par mot-clé et filtre optionnel par compétence.
   * @param {Object} req - Requête Express contenant les paramètres query (motCle, filtre).
   * @param {Object} res - Réponse Express avec la liste des portfolios ou un message d'absence de résultat.
   */
  static rechercherPortfolios(req, res) {
    const { motCle = '', filtre = '' } = req.query;
    let listePortfolios = Portfolio.trouverPortfoliosPublies(motCle);

    // Application du filtre optionnel par compétences (bloc opt du diagramme de séquence 5)
    if (filtre && filtre.trim() !== '') {
      listePortfolios = PortfolioController.filtrerParCompetences(listePortfolios, filtre);
    }

    // Branche [listePortfolios vide] du diagramme de séquence 5
    if (listePortfolios.length === 0) {
      return res.status(200).json({
        succes: false,
        message: "Aucun portfolio ne correspond à votre recherche",
        portfolios: []
      });
    }

    // Branche [listePortfolios non vide]
    return res.status(200).json({
      succes: true,
      portfolios: listePortfolios
    });
  }

  /**
   * Récupère et renvoie la fiche détaillée complète d'un portfolio sélectionné par un employeur.
   * @param {Object} req - Requête Express contenant le paramètre idPortfolio.
   * @param {Object} res - Réponse Express contenant la fiche détaillée ou HTTP 404.
   */
  static chargerFicheDetaillee(req, res) {
    const ficheComplete = Portfolio.getFicheDetaillee(req.params.idPortfolio);
    if (!ficheComplete) {
      return res.status(404).json({ message: "Portfolio introuvable" });
    }
    return res.json(ficheComplete);
  }
}

module.exports = PortfolioController;
