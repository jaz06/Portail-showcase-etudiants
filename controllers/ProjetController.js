const db = require('../database/db');
const { Projet, CaptureEcran } = require('../models/Projet');
const Portfolio = require('../models/portfolio');
const { StorageMiddleware } = require('../middlewares/StorageMiddleware');

/**
 * Contrôleur responsable de la soumission
 * et de la publication des projets étudiants.
 *
 * Diagramme de séquence 3
 * SCRUM-10 / SCRUM-53
 */
class ProjetController {

    /**
     * Traite la soumission d'un projet étudiant.
     * Vérifie les champs obligatoires et les captures.
     *
     * @param {Object} req - Requête Express.
     * @param {Object} res - Réponse Express.
     */
    static soumettreProjet(req, res) {

        const {
            idEtudiant,
            titre,
            description,
            lienGitHub,
            lienDocumentation
        } = req.body;

        const fichiers = req.files || [];
        const avertissements = [];

        // Supprimer les fichiers si la soumission est refusée
        function nettoyerFichiers() {
            for (const fichier of fichiers) {
                StorageMiddleware.supprimerFichierInvalide(
                    fichier.path
                );
            }
        }

        // 1. Vérifier les champs obligatoires
        if (
            typeof titre !== 'string' ||
            typeof description !== 'string' ||
            typeof lienGitHub !== 'string' ||
            !Projet.validerChamps(
                titre.trim(),
                description.trim(),
                lienGitHub.trim()
            )
        ) {
            nettoyerFichiers();

            return res.status(400).json({
                succes: false,
                message: "Les champs obligatoires sont invalides."
            });
        }

        // 2. Vérifier le lien GitHub
        try {
            const url = new URL(lienGitHub.trim());

            if (
                url.hostname !== 'github.com' &&
                url.hostname !== 'www.github.com'
            ) {
                throw new Error("Lien invalide");
            }
        } catch (erreur) {
            nettoyerFichiers();

            return res.status(400).json({
                succes: false,
                message: "Veuillez entrer un lien GitHub valide."
            });
        }

        // 3. Rechercher l'étudiant
        const etudiant = db.utilisateurs.find(
            u => u.id === Number(idEtudiant)
                && u.role === 'etudiant'
        );

        if (!etudiant) {
            nettoyerFichiers();

            return res.status(404).json({
                succes: false,
                message: "Étudiant introuvable."
            });
        }

        // 4. Générer un identifiant pour le projet
        const idProjet = db.projets.reduce(
            (max, p) => Math.max(max, p.id),
            0
        ) + 1;

        // 5. Créer le nouveau projet
        const projet = new Projet(
            idProjet,
            etudiant.id,
            titre.trim(),
            description.trim(),
            lienGitHub.trim(),
            lienDocumentation || ''
        );

        // 6. Vérifier chaque capture d'écran
        for (const fichier of fichiers) {

            // Vérifier la taille maximale de 5 Mo
            if (!CaptureEcran.validerTaille(fichier.size)) {

                StorageMiddleware.supprimerFichierInvalide(
                    fichier.path
                );

                avertissements.push(
                    `${fichier.originalname} dépasse 5 Mo.`
                );

                continue;
            }

            // Vérifier l'extension et le type déclaré
            if (
                !CaptureEcran.validerExtension(
                    fichier.originalname
                ) ||
                !['image/png', 'image/jpeg'].includes(
                    fichier.mimetype
                )
            ) {

                StorageMiddleware.supprimerFichierInvalide(
                    fichier.path
                );

                avertissements.push(
                    `${fichier.originalname} : format non autorisé.`
                );

                continue;
            }

            // Récupérer le chemin de stockage
            const chemin = StorageMiddleware.stockerFichier(
                fichier
            );

            // Créer une capture d'écran
            const capture = new CaptureEcran(
                projet.captures.length + 1,
                fichier.originalname,
                chemin,
                fichier.mimetype,
                fichier.size / (1024 * 1024)
            );

            // Ajouter la capture au projet
            projet.ajouterCaptureEcran(capture);
        }

        // 7. Rechercher le portfolio de l'étudiant
        let portfolio = db.portfolios.find(
            p => p.etudiantId === etudiant.id
        );

        // Créer le portfolio s'il n'existe pas
        if (!portfolio) {
            portfolio = new Portfolio(etudiant);
            db.portfolios.push(portfolio);
        }

        // 8. Associer le projet au portfolio
        Portfolio.ajouterProjet(etudiant.id, projet);

        // 9. Publier le projet dans la vitrine
        projet.publierEnVitrine();

        // 10. Enregistrer le projet en mémoire
        db.projets.push(projet);

        // 11. Retourner la confirmation
        return res.status(201).json({
            succes: true,
            message: "Projet publié avec succès.",
            projet: projet,
            avertissements: avertissements
        });
    }

    /**
     * Retourne la liste des projets avec leurs évaluations.
     *
     * @param {Object} req - Requête Express.
     * @param {Object} res - Réponse Express.
     */
    static listerProjets(req, res) {

        const liste = db.projets.map(p => ({

            ...p,

            evaluations: db.evaluations.filter(
                e => e.projetId === p.id
            )

        }));

        return res.status(200).json(liste);
    }
}

// Exportation du contrôleur
module.exports = ProjetController;