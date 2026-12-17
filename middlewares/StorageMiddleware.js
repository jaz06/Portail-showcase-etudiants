const multer = require('multer');
const path = require('path');
const fs = require('fs');

/**
 * Configuration du répertoire de destination
 * et du nommage des fichiers téléversés.
 * Diagramme de séquence 3 - SCRUM-54.
 */

const uploadDir = path.join(__dirname, '..', 'public', 'uploads');

// Créer le dossier uploads s'il n'existe pas
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuration du stockage des fichiers
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        // Ajouter un horodatage au nom du fichier
        const uniqueName =
            `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`;

        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

/**
 * Gestion du stockage et du nettoyage
 * des captures d'écran sur disque.
 */
class StorageMiddleware {

    /**
     * Retourne l'URL relative de la capture stockée.
     * @param {Object} file - Fichier généré par Multer.
     * @returns {string} Chemin relatif de l'image.
     */
    static stockerFichier(file) {
        return `/uploads/${file.filename}`;
    }

    /**
     * Supprime un fichier invalide.
     * @param {string} filePath - Chemin du fichier.
     */
    static supprimerFichierInvalide(filePath) {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }
}

module.exports = { upload, StorageMiddleware };