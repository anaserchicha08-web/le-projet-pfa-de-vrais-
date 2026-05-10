---
title: "Rapport de Projet de Fin d'Année"
author: "À remplir par l'étudiant(e)"
date: "2024/2025"
---

# 1. Page de Garde (À formater sous Word/PDF selon les normes EMSI)
- **Logo :** EMSI
- **Titre du rapport :** Conception et Développement d'un Système Intégré de Suivi Scolaire et d'Assistance par Intelligence Artificielle
- **Présenté par :** [Votre Nom et Prénom]
- **Filière :** 3IIR
- **Année Universitaire :** 2024/2025
- **Tuteur Académique :** [Nom du Tuteur]
- **Date de soutenance :** [Date]

---

# 2. Remerciements
Je tiens tout d'abord à remercier sincèrement l'École Marocaine des Sciences de l'Ingénieur (EMSI) et l'ensemble de son corps professoral pour la qualité de la formation dispensée.
Je souhaite exprimer ma profonde gratitude à mon tuteur académique, Monsieur/Madame [Nom du tuteur], pour son encadrement, ses précieux conseils et son suivi tout au long de ce projet de fin d’année.
Enfin, je remercie ma famille et mes amis pour leur soutien constant.

---

# 3. Résumé et Abstract

**Résumé :**
Ce rapport documente la conception et le développement d'un "Système de Suivi Scolaire" full-stack moderne. L'objectif principal de ce projet est de digitaliser et d'optimiser la gestion académique au sein d'un établissement d'enseignement. La solution propose un tableau de bord intuitif basé sur le design "Glassmorphism", offrant une gestion sécurisée (RBAC) des emplois du temps, des notes, des absences, et intégrant un module d'Intelligence Artificielle (Claude 3) capable de générer des synthèses personnalisées pour les étudiants. L'architecture repose sur Node.js/Express pour le backend et React.js pour le frontend.

**Abstract:**
This report documents the design and development of a modern full-stack "School Tracking System". The main objective of this project is to digitalize and optimize academic management within an educational institution. The solution features an intuitive dashboard based on "Glassmorphism" design, offering secure Role-Based Access Control (RBAC) for managing timetables, grades, absences, and integrates an Artificial Intelligence module (Claude 3) capable of generating personalized performance syntheses for students. The architecture relies on Node.js/Express for the backend and React.js for the frontend.

---

# 4. Table des matières
*(À générer automatiquement via votre éditeur de texte)*

---

# 5. Liste des figures, tableaux et abréviations
**Abréviations :**
- **API :** Application Programming Interface
- **CRUD :** Create, Read, Update, Delete
- **JWT :** JSON Web Token
- **RBAC :** Role-Based Access Control
- **SGBD :** Système de Gestion de Base de Données
- **UI/UX :** User Interface / User Experience

---

# 6. Introduction générale
L'évolution rapide des technologies de l'information a profondément transformé le secteur de l'éducation. Les établissements scolaires font face à un besoin croissant de digitalisation pour optimiser leurs processus administratifs et pédagogiques. C’est dans ce contexte que s'inscrit ce Projet de Fin d'Année (PFA). 

L'objectif de ce projet est de concevoir et de réaliser une application web robuste appelée "Système de Suivi Scolaire". Cette plateforme vise à centraliser les données académiques en offrant une interaction fluide entre les trois acteurs principaux : l'Administration, les Enseignants et les Étudiants. Afin de se démarquer des plateformes traditionnelles, le projet intègre une approche UI/UX premium (Glassmorphism) et exploite la puissance de l'Intelligence Artificielle pour fournir des feedbacks académiques automatisés.

---

# 7. Chapitres principaux

## Chapitre 1 : Présentation de l’école et du contexte
### 1.1 Présentation de l'établissement d'accueil
L'École Marocaine des Sciences de l'Ingénieur (EMSI) est un établissement d'enseignement supérieur de premier plan au Maroc, fondé en 1986. Elle a pour mission principale la formation d'ingénieurs hautement qualifiés capables de répondre aux défis technologiques et économiques d'aujourd'hui et de demain.
*(Insérer une photo de l'école ou le logo EMSI)*

### 1.2 Le contexte du projet
La gestion manuelle ou fragmentée des emplois du temps, des notes et des absences entraîne souvent des erreurs, une perte de temps et un manque de communication entre les enseignants et les étudiants. Le besoin de développer un système unifié et automatisé s'est donc fait ressentir pour améliorer la qualité du suivi pédagogique.

---

## Chapitre 2 : Présentation du projet
### 2.1 Problématique
Comment centraliser efficacement la gestion des notes, des absences et des emplois du temps tout en offrant une interface utilisateur attrayante et un retour analytique aux étudiants pour améliorer leurs performances ?

### 2.2 Objectifs et Cahier des charges
Le système doit répondre aux exigences suivantes :
- **Espace Administrateur :** Gérer le référentiel académique (Classes, Modules, Matières), les utilisateurs, assigner les emplois du temps et superviser les données de l'école.
- **Espace Enseignant :** Consulter son emploi du temps, visualiser les listes d'étudiants par classe et saisir/mettre à jour les notes.
- **Espace Étudiant :** Consulter son planning, ses notes, ses absences et obtenir une synthèse générée par l'IA de son parcours.
- **Exigences non-fonctionnelles :** Interface moderne, sécurité des données (JWT), performances optimales.

### 2.3 Planification du projet (Diagramme de Gantt)
*(Insérer un tableau ou une image de diagramme de Gantt détaillant les sprints : Analyse, Conception, Maquettage, Développement Backend, Développement Frontend, Intégration IA, Tests)*

---

## Chapitre 3 : Analyse et conception
### 3.1 Analyse des besoins
L'application doit supporter une architecture sécurisée basée sur les rôles (RBAC). Les entités principales identifiées sont : les Utilisateurs (Admins, Professeurs, Étudiants), les Classes, les Modules, les Matières, les Emplois du Temps, les Notes et les Absences.

### 3.2 Modélisation Conceptuelle (UML)
*(Insérer ici vos diagrammes)*
1. **Diagramme de Cas d'Utilisation :** Montrant les interactions entre les acteurs (Admin, Teacher, Student) et le système (Ex: Saisir les notes, générer synthèse IA).
2. **Diagramme de Classes :** Détaillant la structure de la base de données (Users reliés aux Classes, Subjects reliés aux Modules et Teachers, etc.).

### 3.3 Choix technologiques
- **Backend :** Node.js avec le framework Express.js pour la création d'API RESTful.
- **Base de données :** SQLite, choisi pour sa légèreté et son adéquation avec un environnement de développement PFA.
- **Frontend :** React.js (via Vite) pour des composants dynamiques, avec un design CSS natif adoptant le style "Glassmorphism".
- **Intelligence Artificielle :** API Claude 3 (Anthropic) pour l'analyse NLP des données académiques.

---

## Chapitre 4 : Réalisation et développement
### 4.1 Architecture du système
Le projet suit une architecture client-serveur. Le backend expose des endpoints sécurisés par le middleware JWT. Le frontend interagit avec ces API via Axios et gère l'état global de la session grâce à `AuthContext`.

### 4.2 Interfaces et Fonctionnalités développées
L'application se démarque par l'utilisation du "Glassmorphism", caractérisé par des fenêtres translucides, un flou d'arrière-plan et des dégradés subtils.
*(Insérer des captures d'écran : Page de login, Tableau de bord Administrateur avec le Calendrier, Tableau de bord Enseignant pour la saisie des notes)*

### 4.3 Implémentation du Calendrier Graphique
Le tableau de bord intègre un composant `CalendarView` sur-mesure (de type Outlook) utilisant la grille CSS (CSS Grid) pour afficher visuellement les cours, avec filtrage dynamique selon les classes ou les enseignants.

### 4.4 Intégration de l'Intelligence Artificielle
Un endpoint backend sécurisé transmet les données de l'étudiant (notes, absences) via un prompt structuré à l'API de Claude. Le modèle analyse ces informations et renvoie une synthèse textuelle constructive qui est directement affichée sur l'espace de l'étudiant.

---

## Chapitre 5 : Résultats, tests et validation
### 5.1 Environnement de test
Afin de tester la robustesse de l'application, un script de "seeding" a été développé pour injecter des données fictives réalistes dans la base de données : 10 enseignants, 10 étudiants, 5 modules, et des emplois du temps complets.

### 5.2 Validation des fonctionnalités
- **Authentification & Sécurité :** Les routes sont inaccessibles sans token valide, et les actions critiques sont restreintes par rôle.
- **Gestion Académique :** L'assignation des notes et la visualisation dynamique du planning fonctionnent sans latence.
- **Génération IA :** Le retour de l'API externe est pertinent et gère correctement les exceptions (ex: manque de données).
*(Insérer des tableaux de résultats de tests ou des graphiques)*

---

# 8. Conclusion et perspectives
La réalisation de ce Système de Suivi Scolaire a permis de mettre en pratique des concepts avancés en ingénierie logicielle, allant de la conception des bases de données relationnelles au développement d'architectures web modernes intégrant des services Cloud d'Intelligence Artificielle.

Le système développé répond entièrement au cahier des charges initial. L'utilisation du Glassmorphism offre une expérience utilisateur premium, tandis que l'architecture backend assure scalabilité et sécurité.

**Perspectives d'évolution :**
- Migration de SQLite vers une base de données de production plus robuste comme PostgreSQL.
- Développement d'une application mobile compagnon en React Native.
- Intégration de notifications Push/Email pour prévenir instantanément les parents d'une absence.

---

# 9. Bibliographie
- Documentation oﬃcielle de React.js : [https://react.dev/](https://react.dev/)
- Documentation oﬃcielle de Express.js : [https://expressjs.com/](https://expressjs.com/)
- Documentation de l'API Anthropic (Claude) : [https://docs.anthropic.com/](https://docs.anthropic.com/)
- Tutoriels sur le design Glassmorphism et l'UI/UX moderne.

---

# 10. Annexes
*(Inclure ici : des extraits de code cruciaux comme le middleware d'authentification ou le script de connexion à l'IA, le manuel d'utilisation rapide de la plateforme, ou la configuration de la base de données SQLite).*
