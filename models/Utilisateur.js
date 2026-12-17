const crypto = require('crypto');
const db = require('../database/db');

/**
 * Classe abstraite représentant un utilisateur générique du système.
 * Implémente la hiérarchie du diagramme de classes UA2 (Etudiant, Professeur, Employeur).
 */
class Utilisateur {
  /**
   * Initialise les attributs communs d'un utilisateur.
   * Empêche l'instanciation directe de la classe abstraite.
   * @param {number} id - Identifiant unique de l'utilisateur.
   * @param {string} nom - Nom de famille.
   * @param {string} prenom - Prénom.
   * @param {string} email - Adresse courriel unique.
   * @param {string} motDePasseHash - Empreinte SHA-256 du mot de passe.
   */
  constructor(id, nom, prenom, email, motDePasseHash) {
    if (this.constructor === Utilisateur) {
      throw new Error("La classe abstraite Utilisateur ne peut pas être instanciée directement.");
    }
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.motDePasseHash = motDePasseHash;
    this.dateCreation = new Date();
  }

  /**
   * Hache un mot de passe en clair à l'aide de l'algorithme cryptographique SHA-256.
   * Référence : Diagrammes de séquence 1 et 2 (SCRUM-60).
   * @param {string} motDePasse - Mot de passe saisi par l'utilisateur.
   * @returns {string} Empreinte hexadécimale SHA-256.
   */
  static hacherMotDePasse(motDePasse) {
    return crypto.createHash('sha256').update(motDePasse).digest('hex');
  }

  /**
   * Recherche un utilisateur enregistré dans la base de données à partir de son courriel.
   * Référence : Diagramme de séquence 2 (SCRUM-59).
   * @param {string} email - Courriel recherché (insensible à la casse).
   * @returns {Object|null} L'utilisateur trouvé ou null s'il n'existe pas.
   */
  static rechercherParEmail(email) {
    return db.utilisateurs.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  /**
   * Vérifie la validité des identifiants de connexion pour cette instance.
   * @param {string} email - Courriel fourni.
   * @param {string} motDePasse - Mot de passe en clair fourni.
   * @returns {boolean} True si les identifiants correspondent, sinon false.
   */
  seConnecter(email, motDePasse) {
    const hash = Utilisateur.hacherMotDePasse(motDePasse);
    return this.email === email && this.motDePasseHash === hash;
  }

  /**
   * Supprime le jeton de session actif pour déconnecter l'utilisateur.
   * @param {string} token - Jeton de session à invalider.
   */
  seDeconnecter(token) {
    delete db.sessions[token];
  }
}

/**
 * Représente un étudiant pouvant posséder un portfolio, soumettre des projets et consulter ses notes.
 */
class Etudiant extends Utilisateur {
  constructor(id, nom, prenom, email, motDePasseHash, matricule, filiere, promotion) {
    super(id, nom, prenom, email, motDePasseHash);
    this.role = 'etudiant';
    this.matricule = matricule || `ETU${Date.now()}`;
    this.filiere = filiere || 'Informatique';
    this.promotion = promotion || '2026';
  }

  /**
   * Récupère toutes les évaluations attribuées aux projets de cet étudiant.
   * @returns {Array<Object>} Liste des évaluations associées.
   */
  consulterNotes() {
    const mesProjetsIds = db.projets.filter(p => p.etudiantId === this.id).map(p => p.id);
    return db.evaluations.filter(e => mesProjetsIds.includes(e.projetId));
  }
}

/**
 * Représente un professeur habilité à évaluer et noter les projets étudiants.
 */
class Professeur extends Utilisateur {
  constructor(id, nom, prenom, email, motDePasseHash, numeroEmploye, departement) {
    super(id, nom, prenom, email, motDePasseHash);
    this.role = 'professeur';
    this.numeroEmploye = numeroEmploye;
    this.departement = departement;
  }
}

/**
 * Représente un employeur consultant les portfolios publiés dans la vitrine Showcase.
 */
class Employeur extends Utilisateur {
  constructor(id, nom, prenom, email, motDePasseHash, entreprise, poste) {
    super(id, nom, prenom, email, motDePasseHash);
    this.role = 'employeur';
    this.entreprise = entreprise;
    this.poste = poste;
  }
}

module.exports = { Utilisateur, Etudiant, Professeur, Employeur };
