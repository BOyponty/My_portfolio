export const projects = [
    {
        id: 'techstock',
        number: '01',
        color: '#E63946',
        title: { fr: 'TechStock', en: 'TechStock' },
        subtitle: {
            fr: 'Application de gestion du parc informatique',
            en: 'IT asset management application',
        },
        need: {
            fr: "Le service informatique devait suivre manuellement un parc d'équipements en croissance : perte de traçabilité, difficultés d'inventaire et absence d'historique des affectations.",
            en: 'The IT department had to track a growing equipment fleet manually: loss of traceability, inventory difficulties and no assignment history.',
        },
        built: {
            fr: [
                'Modélisation de la base de données (équipements, utilisateurs, affectations).',
                'Développement d’un CRUD complet avec Laravel et Blade.',
                'Tableau de bord de suivi et export des inventaires.',
            ],
            en: [
                'Database modeling (equipment, users, assignments).',
                'Full CRUD development with Laravel and Blade.',
                'Tracking dashboard and inventory export.',
            ],
        },
        tech: ['Laravel', 'PHP', 'MySQL', 'Blade'],
        link: 'https://github.com/BOyponty/techstock.git',
        code: null,
    },
    {
        id: 'coffi',
        number: '02',
        color: '#9B5DE5',
        title: { fr: 'Galerie Coffi', en: 'Coffi Gallery' },
        subtitle: {
            fr: "Application de gestion de galerie d'art",
            en: 'Art gallery management application',
        },
        need: {
            fr: "L'atelier Coffi gérait ses œuvres et ses visiteurs sur papier. Il fallait centraliser le catalogue et faciliter la présentation des collections.",
            en: 'Atelier Coffi managed its artworks and visitors on paper. The catalogue needed to be centralized and collections easier to present.',
        },
        built: {
            fr: [
                'Catalogue numérique des œuvres avec fiches détaillées.',
                'Gestion des artistes et des expositions.',
                'Interface d’administration simple pour l’équipe.',
            ],
            en: [
                'Digital catalogue of artworks with detailed sheets.',
                'Artist and exhibition management.',
                'Simple admin interface for the team.',
            ],
        },
        tech: ['Laravel', 'PHP', 'MySQL'],
        link: 'https://github.com/BOyponty/Les_Ateliers_Coffi',
        code: null,
    },
    {
        id: 'pendu',
        number: '03',
        color: '#00B4D8',
        title: { fr: 'Jeu du pendu', en: 'Hangman Game' },
        subtitle: {
            fr: 'Application mobile développée avec Flutter',
            en: 'Mobile application built with Flutter',
        },
        need: {
            fr: 'Projet personnel pour approfondir Flutter et la gestion d’état sur mobile.',
            en: 'Personal project to deepen Flutter and mobile state management skills.',
        },
        built: {
            fr: [
                'Logique de jeu complète et génération de mots aléatoires.',
                'Interface responsive et animations.',
                'Gestion des scores et des parties.',
            ],
            en: [
                'Complete game logic and random word generation.',
                'Responsive interface and animations.',
                'Score and game session management.',
            ],
        },
        tech: ['Flutter', 'Dart'],
        link: 'https://github.com/BOyponty/Pendu_dart',
        code: null,
    },
    {
        id: 'cactuce',
        number: '04',
        color: '#06D6A0',
        title: { fr: 'Landing page Cactuce', en: 'Cactuce Landing Page' },
        subtitle: {
            fr: 'Page d’atterrissage produit',
            en: 'Product landing page',
        },
        need: {
            fr: 'Présenter un produit avec une page moderne, rapide et responsive.',
            en: 'Showcase a product with a modern, fast and responsive page.',
        },
        built: {
            fr: [
                'Intégration responsive fidèle à la maquette.',
                'Animations au défilement et sections modulaires.',
                'Optimisation des performances et du référencement de base.',
            ],
            en: [
                'Responsive integration faithful to the mockup.',
                'Scroll animations and modular sections.',
                'Performance optimization and basic SEO.',
            ],
        },
        tech: ['HTML', 'CSS', 'JavaScript'],
        link: 'https://github.com/BOyponty/LandingPro',
        code: null,
    },
    {
        id: 'ehajd',
        number: '05',
        color: '#F77F00',
        title: { fr: 'Tests eHadj', en: 'eHadj Tests' },
        subtitle: {
            fr: 'Tests de nouvelles fonctionnalités de la plateforme eHadj',
            en: 'Testing new features of the eHadj platform',
        },
        need: {
            fr: 'Valider la fiabilité des nouvelles fonctionnalités avant mise en production.',
            en: 'Validate the reliability of new features before production release.',
        },
        built: {
            fr: [
                'Scénarios de tests fonctionnels et cas limites.',
                'Rapports de bugs détaillés et reproductibles.',
                'Vérification de la régression sur les parcours clés.',
            ],
            en: [
                'Functional test scenarios and edge cases.',
                'Detailed, reproducible bug reports.',
                'Regression checks on key user flows.',
            ],
        },
        tech: ['Tests fonctionnels', 'Documentation'],
        link: 'https://ehadj.cactuce.com',
        code: null,
    },
    {
        id: 'employes',
        number: '06',
        color: '#118AB2',
        title: { fr: 'Gestion des employés', en: 'Employee Management' },
        subtitle: {
            fr: 'Application CRUD',
            en: 'CRUD application',
        },
        need: {
            fr: 'Offrir un outil simple pour créer, lire, modifier et supprimer les fiches employés.',
            en: 'Provide a simple tool to create, read, update and delete employee records.',
        },
        built: {
            fr: [
                'CRUD complet avec validation des formulaires.',
                'Recherche et filtres sur la liste des employés.',
                'Interface d’administration claire.',
            ],
            en: [
                'Full CRUD with form validation.',
                'Search and filters on the employee list.',
                'Clean admin interface.',
            ],
        },
        tech: ['Laravel', 'PHP', 'MySQL'],
        link: 'https://github.com/Sonia2002Noumon/Clean-App',
        code: null,
    },
    {
        id: 'recettes',
        number: '07',
        color: '#EF476F',
        title: { fr: 'Gestion de recettes', en: 'Recipe Management' },
        subtitle: {
            fr: 'Application de gestion de recettes avec Laravel',
            en: 'Recipe management application with Laravel',
        },
        need: {
            fr: 'Organiser des recettes, leurs ingrédients et leurs étapes dans une base centralisée.',
            en: 'Organize recipes, their ingredients and steps in a centralized database.',
        },
        built: {
            fr: [
                'Modèle relationnel recettes / ingrédients / étapes.',
                'Formulaires dynamiques d’ajout et d’édition.',
                'Affichage public des recettes.',
            ],
            en: [
                'Relational model recipes / ingredients / steps.',
                'Dynamic add and edit forms.',
                'Public recipe display.',
            ],
        },
        tech: ['Laravel', 'PHP', 'MySQL'],
        link: 'https://github.com/BOyponty/gestion-des-oeuvres',
        code: null,
    },
    {
        id: 'connect4',
        number: '08',
        color: '#8338EC',
        title: { fr: 'Connect-4', en: 'Connect-4' },
        subtitle: {
            fr: 'Jeu développé avec Raylib',
            en: 'Game built with Raylib',
        },
        need: {
            fr: 'Explorer la programmation de jeux et la logique de grille en C.',
            en: 'Explore game programming and grid logic in C.',
        },
        built: {
            fr: [
                'Grille et détection de victoire.',
                'Mode deux joueurs et gestion des tours.',
                'Rendu graphique avec Raylib.',
            ],
            en: [
                'Grid and win detection.',
                'Two-player mode and turn management.',
                'Graphical rendering with Raylib.',
            ],
        },
        tech: ['C', 'Raylib'],
        link: null,
        code: null,
    },
]; 