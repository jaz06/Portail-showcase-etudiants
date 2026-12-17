const crypto = require('crypto');

/**
 * Génère une empreinte SHA-256 pour initialiser les mots de passe des comptes de démonstration.
 * @param {string} mdp - Mot de passe en clair.
 * @returns {string} Empreinte hexadécimale SHA-256.
 */
function hashInit(mdp) {
  return crypto.createHash('sha256').update(mdp).digest('hex');
}

/**
 * Base de données en mémoire simulant la persistance des entités du diagramme de classes :
 * utilisateurs (étudiants, professeur, employeur), portfolios, projets, évaluations et sessions.
 */
const db = {
  utilisateurs: [
    {
      id: 1,
      role: 'etudiant',
      nom: 'Djouadi',
      prenom: 'Yasmine',
      email: 'yasmine@college.ca',
      motDePasseHash: hashInit('123456'),
      matricule: 'ETU202601',
      filiere: 'Informatique',
      promotion: '2026',
      dateCreation: new Date()
    },
    {
      id: 2,
      role: 'etudiant',
      nom: 'Afoun',
      prenom: 'Malissa',
      email: 'malissa@college.ca',
      motDePasseHash: hashInit('123456'),
      matricule: 'ETU202602',
      filiere: 'Informatique',
      promotion: '2026',
      dateCreation: new Date()
    },
    {
      id: 3,
      role: 'etudiant',
      nom: 'Kachtel',
      prenom: 'Anis',
      email: 'anis@college.ca',
      motDePasseHash: hashInit('123456'),
      matricule: 'ETU202603',
      filiere: 'Informatique',
      promotion: '2026',
      dateCreation: new Date()
    },
    {
      id: 4,
      role: 'professeur',
      nom: 'Tremblay',
      prenom: 'Marc',
      email: 'prof@college.ca',
      motDePasseHash: hashInit('123456'),
      numeroEmploye: 'PROF101',
      departement: 'Génie Logiciel',
      dateCreation: new Date()
    },
    {
      id: 5,
      role: 'employeur',
      nom: 'Dubois',
      prenom: 'Sophie',
      email: 'rh@techcorp.ca',
      motDePasseHash: hashInit('123456'),
      entreprise: 'TechCorp',
      poste: 'Recruteuse TI',
      dateCreation: new Date()
    }
  ],
  portfolios: [
    {
      id: 1,
      etudiantId: 1,
      titre: 'Portfolio Développement Web & UML - Yasmine Djouadi',
      biographie: 'Étudiante en informatique passionnée par JavaScript, Node.js et la conception UML.',
      competences: ['JavaScript', 'Node.js', 'UML', 'Git', 'SQL'],
      estPublie: true,
      dateMiseAJour: new Date()
    }
  ],
  projets: [
    {
      id: 1,
      portfolioId: 1,
      etudiantId: 1,
      titre: 'Système de Gestion Académique',
      description: 'Application complète développée en Node.js avec architecture MVC et tests automatisés.',
      lienGitHub: 'https://github.com',
      lienDocumentation: 'https://github.com',
      dateSoumission: new Date(),
      statut: 'Publié',
      captures: []
    }
  ],
  evaluations: [],
  sessions: {}
};

module.exports = db;
