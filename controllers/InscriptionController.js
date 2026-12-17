const db = require('../database/db');
const { Utilisateur, Etudiant } = require('../models/utilisateur');
const Portfolio = require('../models/portfolio');

/**
 * Contrôleur gérant le processus d'inscription des étudiants.
 * Implémente le Diagramme de séquence 1 (SCRUM-11 / SCRUM-58).
 */
class InscriptionController {
  /**
   * Valide l'intégrité des champs du formulaire d'inscription et vérifie l'unicité du courriel.
   * @param {Object} donnees - Données envoyées depuis PageInscriptionUI (nom, prenom, email, motDePasse).
   * @returns {Array<string>} Liste des messages d'erreur détectés (vide si valide).
   */
  static validerChampsFormulaire(donnees) {
    const erreurs = [];
    if (!donnees.nom || donnees.nom.trim() === '') erreurs.push("Le nom est obligatoire.");
    if (!donnees.prenom || donnees.prenom.trim() === '') erreurs.push("Le prénom est obligatoire.");
    if (!donnees.email || !donnees.email.includes('@')) erreurs.push("Courriel invalide.");
    if (!donnees.motDePasse || donnees.motDePasse.length < 6) {
      erreurs.push("Le mot de passe doit contenir au moins 6 caractères.");
    }
    // Vérification de non-duplication du courriel en base de données
    if (donnees.email && Utilisateur.rechercherParEmail(donnees.email)) {
      erreurs.push("Ce courriel est déjà utilisé.");
    }
    return erreurs;
  }

  /**
   * Traite la requête HTTP POST d'inscription : hache le mot de passe, crée l'étudiant et son portfolio.
   * @param {Object} req - Requête Express contenant le corps JSON du formulaire.
   * @param {Object} res - Réponse Express (HTTP 201 si succès, HTTP 400 si erreurs de validation).
   */
  static soumettreInscription(req, res) {
    const donnees = req.body;
    const listeErreurs = InscriptionController.validerChampsFormulaire(donnees);

    // Branche [Champs valides et email disponible] du diagramme de séquence 1
    if (listeErreurs.length === 0) {
      const mdpHash = Utilisateur.hacherMotDePasse(donnees.motDePasse);
      const nouvelId = db.utilisateurs.length + 1;

      const etudiantCree = new Etudiant(
        nouvelId,
        donnees.nom,
        donnees.prenom,
        donnees.email,
        mdpHash,
        donnees.matricule,
        donnees.programme,
        '2026'
      );
      db.utilisateurs.push(etudiantCree);

      // Création automatique du portfolio associé à l'étudiant (relation 1..1)
      const portfolioCree = new Portfolio(etudiantCree);
      db.portfolios.push(portfolioCree);

      return res.status(201).json({
        succes: true,
        message: "Inscription réussie ! Votre portfolio a été créé.",
        etudiantId: etudiantCree.id
      });
    }

    // Branche [Champs invalides ou email déjà utilisé] (SCRUM-58)
    return res.status(400).json({
      succes: false,
      erreurs: listeErreurs
    });
  }
}

module.exports = InscriptionController;
