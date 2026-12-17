const db = require('../database/db');
const { Projet } = require('../models/Projet');
const Evaluation = require('../models/Evaluation');

/**
 * Contrôleur gérant le volet de notation des projets par les enseignants.
 * Implémente le Diagramme de séquence 4 (SCRUM-12).
 */
class EvaluationController {
  /**
   * Charge les informations détaillées d'un projet afin de l'afficher dans le volet de notation.
   * @param {Object} req - Requête Express contenant le paramètre idProjet.
   * @param {Object} res - Réponse Express avec les détails du projet ou HTTP 404.
   */
  static chargerVoletNotation(req, res) {
    const infosProjet = Projet.getInfosProjet(req.params.idProjet);
    if (!infosProjet) {
      return res.status(404).json({ message: "Projet introuvable" });
    }
    return res.json(infosProjet);
  }

  /**
   * Valide le barème de la note et enregistre l'évaluation du professeur pour un projet donné.
   * @param {Object} req - Requête Express contenant idProjet, idProf, note et retroaction.
   * @param {Object} res - Réponse Express (HTTP 201 si enregistrée, HTTP 400 si hors barème).
   */
  static enregistrerEvaluation(req, res) {
    const { idProjet, idProf, note, retroaction } = req.body;

    // Branche [noteValide == false] du diagramme de séquence 4
    if (!Evaluation.validerBaremeNote(note)) {
      return res.status(400).json({
        succes: false,
        message: "La note doit être comprise entre 0 et 100"
      });
    }

    // Branche [noteValide == true] : création et association de la note au projet
    const evaluationEnregistree = new Evaluation(
      db.evaluations.length + 1,
      idProjet,
      idProf || 4,
      note,
      retroaction || ''
    );
    evaluationEnregistree.enregistrerNote();

    return res.status(201).json({
      succes: true,
      message: "Note enregistrée et affichée à l'étudiant",
      evaluation: evaluationEnregistree
    });
  }
}

module.exports = EvaluationController;