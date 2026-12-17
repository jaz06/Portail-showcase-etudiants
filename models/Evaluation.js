const db = require('../database/db');

/**
 * Classe représentant l'évaluation et la note attribuées par un professeur à un projet.
 * Implémente l'entité Evaluation du diagramme de classes UA2 (SCRUM-66).
 */
class Evaluation {
  /**
   * Crée une nouvelle évaluation associée à un projet et à un professeur.
   * @param {number} id - Identifiant unique de l'évaluation.
   * @param {number} projetId - Identifiant du projet évalué.
   * @param {number} profId - Identifiant du professeur évaluateur.
   * @param {number} note - Note numérique comprise entre 0 et 100.
   * @param {string} commentaire - Rétroaction textuelle destinée à l'étudiant.
   */
  constructor(id, projetId, profId, note, commentaire) {
    this.id = id;
    this.projetId = Number(projetId);
    this.profId = Number(profId);
    this.note = Number(note);
    this.commentaire = commentaire;
    this.dateEvaluation = new Date();
  }

  /**
   * Vérifie que la note saisie respecte le barème académique (entre 0 et 100 inclus).
   * Référence : Diagramme de séquence 4 (validerBarèmeNote).
   * @param {number|string} note - Valeur de la note à contrôler.
   * @returns {boolean} True si la note est un nombre valide entre 0 et 100.
   */
  static validerBaremeNote(note) {
    const n = Number(note);
    return !isNaN(n) && n >= 0 && n <= 100;
  }

  /**
   * Persiste l'évaluation courante dans la base de données.
   * @returns {boolean} True une fois l'enregistrement effectué.
   */
  enregistrerNote() {
    db.evaluations.push(this);
    return true;
  }

  /**
   * Formate la note et la rétroaction pour l'affichage dans le portfolio étudiant.
   * @returns {string} Chaîne formatée contenant la note sur 100 et le commentaire.
   */
  afficherNote() {
    return `Note : ${this.note}/100 - Rétroaction : ${this.commentaire}`;
  }
}

module.exports = Evaluation;