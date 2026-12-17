const path = require('path');
const db = require('../database/db');

/**
 * Représente une capture d'écran associée
 * à un projet étudiant.
 * SCRUM-55 : Validation de la taille et de l'extension.
 */
class CaptureEcran {

    /**
     * Initialise les informations d'une capture.
     */
    constructor(id, nomFichier, cheminStockage, format, tailleMo) {
        this.id = id;
        this.nomFichier = nomFichier;
        this.cheminStockage = cheminStockage;
        this.format = format;
        this.tailleMo = tailleMo;
    }

    /**
     * Vérifie que la taille ne dépasse pas 5 Mo.
     * @param {number} tailleOctets - Taille en octets.
     * @param {number} maxMo - Taille maximale autorisée.
     * @returns {boolean}
     */
    static validerTaille(tailleOctets, maxMo = 5.0) {
        const tailleMo = tailleOctets / (1024 * 1024);
        return tailleMo <= maxMo;
    }

    /**
     * Vérifie les extensions PNG, JPG et JPEG.
     * @param {string} nomFichier - Nom du fichier.
     * @returns {boolean}
     */
    static validerExtension(nomFichier) {
        const ext = path.extname(nomFichier).toLowerCase();

        return ['.png', '.jpg', '.jpeg'].includes(ext);
    }
}

/**
 * Représente un projet académique soumis
 * par un étudiant dans son portfolio.
 * Conforme à la classe Projet prévue dans UA2.
 */
class Projet {

    constructor(id, etudiantId, titre, description,
                lienGitHub, lienDocumentation = '') {

        this.id = id;
        this.etudiantId = Number(etudiantId);
        this.titre = titre;
        this.description = description;
        this.lienGitHub = lienGitHub;
        this.lienDocumentation = lienDocumentation;
        this.dateSoumission = new Date();
        this.statut = 'Soumis';
        this.captures = [];
    }

    /**
     * Vérifie les champs obligatoires
     * et le préfixe du lien fourni.
     */
    static validerChamps(titre, description, lienGitHub) {

        if (!titre || !description || !lienGitHub) {
            return false;
        }

        return lienGitHub.startsWith('http://') ||
               lienGitHub.startsWith('https://');
    }

    /**
     * Ajoute une capture d'écran au projet.
     * @param {CaptureEcran} capture
     * @returns {boolean}
     */
    ajouterCaptureEcran(capture) {
        this.captures.push(capture);
        return true;
    }

    /**
     * Publie le projet dans la vitrine.
     */
    publierEnVitrine() {
        this.statut = 'Publié';
    }

    /**
     * Recherche un projet par son identifiant.
     * @param {number|string} idProjet
     * @returns {Object|null}
     */
    static getInfosProjet(idProjet) {
        return db.projets.find(
            p => p.id === Number(idProjet)
        ) || null;
    }
}

// Exportation des deux classes
module.exports = { Projet, CaptureEcran };