export const projects = [
    {
        id: 'ehajd',
        number: '01',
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
    },,
    {
        id: 'leon-shop',
        number: '02',
        color: '#FF9F1C',
        title: { fr: 'Site e-commerce WordPress', en: 'WordPress E-commerce Website' },
        subtitle: {
            fr: 'Boutique en ligne conçue avec WordPress',
            en: 'Online store built with WordPress',
        },
        need: {
            fr: 'Créer une présence en ligne dédiée au commerce et faciliter la découverte de l’offre.',
            en: 'Create an online presence for commerce and make the store’s offerings easy to discover.',
        },
        built: {
            fr: [
                'Création d’un site e-commerce avec WordPress.',
                'Mise en place d’une vitrine en ligne claire pour présenter l’offre.',
                'Conception d’un parcours de consultation simple pour les visiteurs.',
            ],
            en: [
                'Creation of an e-commerce website with WordPress.',
                'A clear online storefront to present the available offering.',
                'A straightforward browsing experience for visitors.',
            ],
        },
        tech: ['WordPress'],
        link: 'https://leon-shop.safarystore.com',
        code: null,
    },,
    {
        id: 'klinatop',
        number: '03',
        color: '#00C2A8',
        title: { fr: 'KlinaTop', en: 'KlinaTop' },
        subtitle: {
            fr: 'Gestion et suivi des présences',
            en: 'Attendance management and tracking',
        },
        need: {
            fr: 'Centraliser les informations de présence et fiabiliser le suivi des justificatifs.',
            en: 'Centralize attendance information and make supporting documents easier to track reliably.',
        },
        built: {
            fr: [
                'Conception d’une solution numérique dédiée au suivi des présences.',
                'Centralisation des informations pour faciliter leur consultation.',
                'Prise en compte de la fiabilité des justificatifs dans le suivi.',
            ],
            en: [
                'Design of a digital solution for attendance tracking.',
                'Centralized information for easier access and review.',
                'A focus on reliable tracking of supporting documents.',
            ],
        },
        tech: ['React'],
        link: 'https://klinatop.vercel.app',
        code: null,
    },,
    {
        id: 'techstock',
        number: '04',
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
    },,
    {
        id: 'coffi',
        number: '05',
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
    },,
    {
        id: 'pendu',
        number: '06',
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
    },,
    {
        id: 'cactuce',
        number: '07',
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
    },,
    {
        id: 'employes',
        number: '08',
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
    },,
    {
        id: 'recettes',
        number: '09',
        color: '#EF476F',
        title: { fr: 'gestion des oeuvres', en: 'Recipe Management' },
        subtitle: {
            fr: 'Application de gestion de oeuvres avec Laravel',
            en: 'Recipe management application with Laravel',
        },
        need: {
            fr: 'Organiser des oeuvres, leurs cartels et leurs certificats et leurs étapes dans une base centralisée.',
            en: 'organize the oeuvres, their labels and certificates and their steps in a centralized database.',
        },
        built: {
            fr: [
                'Modèle relationnel oeuvres / cartels / certificats / étapes.',
                'Formulaires dynamiques d’ajout et d’édition.',
                'Affichage public des oeuvres.',
            ],
            en: [
                'Relational model oeuvres / labels / certificates / steps.',
                'Dynamic add and edit forms.',
                'Public oeuvre display.',
            ],
        },
        tech: ['Laravel', 'PHP', 'MySQL'],
        link: 'https://github.com/BOyponty/gestion-des-oeuvres',
        code: null,
    },,
    {
        id: 'fadart-tech',
        number: '10',
        color: '#593C8F',
        title: { fr: 'FAD’ART-TECH', en: 'FAD’ART-TECH' },
        subtitle: {
            fr: 'Entrepreneuriat, art, culture et technologies numériques',
            en: 'Entrepreneurship, art, culture and digital technology',
        },
        need: {
            fr: 'Imaginer des solutions numériques qui répondent aux enjeux des secteurs de l’art et de la culture.',
            en: 'Explore digital solutions that address the needs of the art and culture sectors.',
        },
        built: {
            fr: [
                'Développement d’un projet entrepreneurial à la croisée de l’art, de la culture et du numérique.',
                'Exploration de solutions digitales adaptées à ces secteurs.',
                'Mobilisation de Laravel, Vue.js et Tailwind CSS.',
            ],
            en: [
                'An entrepreneurial project at the intersection of art, culture and technology.',
                'Exploration of digital solutions for these sectors.',
                'Built with Laravel, Vue.js and Tailwind CSS.',
            ],
        },
        tech: ['Laravel', 'Vue.js', 'Tailwind CSS'],
        link: 'https://github.com/Sonia2002Noumon/fadArtTech',
        code: null,
    },,
    {
        id: 'pixel-perfect',
        number: '11',
        color: '#219EBC',
        title: { fr: 'Pixel Perfect', en: 'Pixel Perfect' },
        subtitle: {
            fr: 'Intégration web en HTML5 et CSS3',
            en: 'Web implementation with HTML5 and CSS3',
        },
        need: {
            fr: 'Reproduire une interface web avec une attention particulière à la fidélité visuelle.',
            en: 'Recreate a web interface with close attention to visual accuracy.',
        },
        built: {
            fr: [
                'Structuration de l’interface avec HTML5.',
                'Mise en forme et composition visuelle avec CSS3.',
                'Travail précis sur les espacements, les couleurs et la typographie.',
            ],
            en: [
                'Structured the interface with HTML5.',
                'Styled and composed the layout with CSS3.',
                'Focused on accurate spacing, colors and typography.',
            ],
        },
        tech: ['HTML5', 'CSS3'],
        link: 'https://github.com/BOyponty/Portfolio-pixelperfect',
        code: null,
    },,
    {
        id: 'connect4',
        number: '12',
        color: '#8338EC',
        title: { fr: 'Jeu du Puissance 4', en: 'Connect Four' },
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
    },,
    {
        id: 'flappy-bird',
        number: '13',
        color: '#F72585',
        title: { fr: 'Jeu Flappy Bird', en: 'Flappy Bird Game' },
        subtitle: {
            fr: 'Jeu développé en Java',
            en: 'Game developed in Java',
        },
        need: {
            fr: 'Mettre en pratique les fondamentaux de Java dans le développement d’un jeu interactif.',
            en: 'Apply Java fundamentals to the development of an interactive game.',
        },
        built: {
            fr: [
                'Création d’une adaptation du principe de Flappy Bird.',
                'Mise en œuvre de la logique et des interactions de jeu.',
                'Développement en Java.',
            ],
            en: [
                'Created an adaptation of the Flappy Bird gameplay.',
                'Implemented game logic and player interactions.',
                'Developed in Java.',
            ],
        },
        tech: ['Java'],
        link: null,
        code: null,
    },,
    {
        id: 'portfolio-personnel',
        number: '14',
        color: '#3A86FF',
        title: { fr: 'Portfolio personnel', en: 'Personal Portfolio' },
        subtitle: {
            fr: 'Présentation de projets avec React',
            en: 'Project showcase built with React',
        },
        need: {
            fr: 'Présenter mes projets et mon parcours dans un espace personnel accessible en ligne.',
            en: 'Present projects and experience in a personal online space.',
        },
        built: {
            fr: [
                'Création d’un portfolio avec React pour mettre en valeur les projets.',
                'Organisation des réalisations dans une présentation claire.',
                'Utilisation de Git et GitHub pour le suivi du code.',
            ],
            en: [
                'Built a React portfolio to showcase projects.',
                'Organized work in a clear, easy-to-browse presentation.',
                'Used Git and GitHub for source control.',
            ],
        },
        tech: ['React', 'Git', 'GitHub'],
        link: null,
        code: null,
    },
]; 