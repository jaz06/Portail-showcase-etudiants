# Portail de gestion des projets étudiants et portfolios (Showcase)

Application web réalisée dans le cadre du cours **Analyse et conception des systèmes (Évaluation Sommative UA3 – Git et GitHub)**. Elle implémente l'architecture UML conçue lors de l'UA2 (diagrammes de classes, cas d'utilisation et diagrammes de séquence).

## Fonctionnalités principales

* **Gestion des comptes et authentification (US2 / SCRUM-11, SCRUM-59)** : Inscription des étudiants avec validation des champs, hachage sécurisé des mots de passe (SHA-256), création automatique du portfolio et authentification.
* **Soumission de projets et captures d'écran (US1 / SCRUM-10)** : Formulaire complet avec validation des champs obligatoires (titre, description, lien GitHub) et upload d'images via `StorageMiddleware` (limite de 5 Mo, formats PNG/JPG).
* **Évaluation et notation (US3 / SCRUM-12)** : Espace enseignant permettant d'attribuer une note sur 100 et une rétroaction affichée sur le portfolio de l'étudiant.
* **Consultation et recherche Showcase (US4 / SCRUM-13)** : Vitrine publique permettant aux employeurs de rechercher des portfolios par mot-clé ou par compétence et de consulter la fiche détaillée.

## Technologies utilisées

* **Backend** : Node.js, Express.js, Multer (gestion des fichiers), Crypto (SHA-256)
* **Frontend** : HTML5, CSS3, JavaScript (Fetch API)
* **Gestion de projet & Versioning** : Jira (Scrum), Git et GitHub

## Installation et exécution

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/jaz06/Portail-showcase-etudiants.git
   cd Portail-showcase-etudiants
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Démarrer le serveur :
   ```bash
   npm start
   ```
4. Ouvrir le navigateur à l'adresse : `http://localhost:3000`

## Membres de l'équipe

* **Anis Kachtel**
* **Yasmine Djouadi**
* **Malissa Afoun**
