const express = require('express');
const path = require('path');

// Importation des contrôleurs correspondant aux 5 diagrammes de séquence de l'UA2
const InscriptionController = require('./controllers/InscriptionController');
const AuthController = require('./controllers/authController');
const ProjetController = require('./controllers/ProjetController');
const EvaluationController = require('./controllers/EvaluationController');
const PortfolioController = require('./controllers/PortfolioController');
const { upload } = require('./middlewares/StorageMiddleware');

const app = express();
const PORT = 3000;

// Middlewares Express pour analyser le JSON, les formulaires et servir les fichiers statiques
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes API REST associées aux cas d'utilisation ---

// UC-1 : Création de compte étudiant et authentification (Diagrammes 1 & 2)
app.post('/api/inscription', InscriptionController.soumettreInscription);
app.post('/api/connexion', AuthController.authentifier);

// UC-3 : Consultation et soumission de projets avec upload de captures d'écran (Diagramme 3)
app.get('/api/projets', ProjetController.listerProjets);
app.post('/api/projets', upload.array('capturesEcran', 5), ProjetController.soumettreProjet);

// UC-4 : Chargement du volet de notation et enregistrement des évaluations (Diagramme 4)
app.get('/api/evaluations/projet/:idProjet', EvaluationController.chargerVoletNotation);
app.post('/api/evaluations', EvaluationController.enregistrerEvaluation);

// UC-5 : Recherche et affichage détaillé des portfolios dans la vitrine Showcase (Diagramme 5)
app.get('/api/portfolios', PortfolioController.rechercherPortfolios);
app.get('/api/portfolios/:idPortfolio', PortfolioController.chargerFicheDetaillee);

// Démarrage du serveur HTTP sur le port configuré
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
