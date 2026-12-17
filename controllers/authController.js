const crypto = require('crypto');
const db = require('../database/db');
const { Utilisateur } = require('../models/utilisateur');

/**
 * Contrôleur gérant l'authentification et l'ouverture de session des utilisateurs.
 * Implémente le Diagramme de séquence 2 (SCRUM-59).
 */
class AuthController {
  /**
   * Génère un jeton hexadécimal aléatoire et enregistre la session active en mémoire.
   * @param {Object} utilisateur - Instance utilisateur authentifiée.
   * @returns {string} Jeton de session unique (sessionToken).
   */
  static creerSessionUtilisateur(utilisateur) {
    const sessionToken = crypto.randomBytes(16).toString('hex');
    db.sessions[sessionToken] = {
      userId: utilisateur.id,
      role: utilisateur.role,
      nomComplet: `${utilisateur.prenom} ${utilisateur.nom}`
    };
    return sessionToken;
  }

  /**
   * Vérifie les identifiants soumis par l'utilisateur en comparant l'empreinte SHA-256.
   * @param {Object} req - Requête Express contenant email et motDePasse.
   * @param {Object} res - Réponse Express (HTTP 200 avec token si valide, HTTP 401 sinon).
   */
  static authentifier(req, res) {
    const { email, motDePasse } = req.body;
    const utilisateurTrouve = Utilisateur.rechercherParEmail(email || '');

    if (utilisateurTrouve) {
      const hashSaisi = Utilisateur.hacherMotDePasse(motDePasse || '');
      if (hashSaisi === utilisateurTrouve.motDePasseHash) {
        const sessionToken = AuthController.creerSessionUtilisateur(utilisateurTrouve);
        return res.status(200).json({
          succes: true,
          sessionToken,
          userId: utilisateurTrouve.id,
          role: utilisateurTrouve.role,
          nomComplet: `${utilisateurTrouve.prenom} ${utilisateurTrouve.nom}`
        });
      }
    }

    return res.status(401).json({
      succes: false,
      message: "Email ou mot de passe invalide"
    });
  }
}

module.exports = AuthController;
