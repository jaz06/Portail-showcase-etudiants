const express = require('express');
const path = require('path');

const InscriptionController = require('./controllers/InscriptionController');
const AuthController = require('./controllers/AuthController');
const ProjetController = require('./controllers/ProjetController');
const EvaluationController = require('./controllers/EvaluationController');
const PortfolioController = require('./controllers/PortfolioController');
const { upload } = require('./middlewares/StorageMiddleware');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes API conformes aux 5 diagrammes de séquence de l'UA2
app.post('/api/inscription', InscriptionController.soumettreInscription);
app.post('/api/connexion', AuthController.authentifier);

app.get('/api/projets', ProjetController.listerProjets);
app.post('/api/projets', upload.array('capturesEcran', 5), ProjetController.soumettreProjet);

app.get('/api/evaluations/projet/:idProjet', EvaluationController.chargerVoletNotation);
app.post('/api/evaluations', EvaluationController.enregistrerEvaluation);

app.get('/api/portfolios', PortfolioController.rechercherPortfolios);
app.get('/api/portfolios/:idPortfolio', PortfolioController.chargerFicheDetaillee);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
