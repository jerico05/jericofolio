const fr = {
  meta: {
    title: 'Kossi Senyo | Développeur Backend & AI Engineer',
    description: 'Portfolio de Koudozian Kossi Senyo - Développeur Backend & AI Engineer',
  },
  profile: {
    roleSubtitle: 'Backend & AI Engineer',
    titleLead: 'Développeur Backend &',
    titleAccent: 'Intelligence Artificielle',
    bio: "Spécialisé dans la conception d'applications web et mobiles et l'intégration de solutions d'intelligence artificielle. Je conçois des solutions robustes, évolutives et orientées vers des besoins métiers concrets.",
    stats: [
      { value: '2+', label: "Années d'expérience" },
      { value: '5+', label: 'Projets réalisés' },
      { value: '3+', label: 'Technologies IA' },
    ],
    footerTagline:
      'Développeur Backend & AI Engineer passionné par la création de solutions intelligentes et évolutives.',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    projects: 'Projets',
    certifications: 'Certifications',
    process: 'Processus',
    contact: 'Contact',
  },
  ui: {
    contactMe: 'Contactez-moi',
    menu: 'Menu',
    switchLanguage: 'Changer la langue',
    networks: 'Réseaux',
    hello: 'BONJOUR, JE SUIS',
    viewProjects: 'Voir mes projets',
    downloadCv: 'Télécharger CV',
    selectedProjects: 'Projets sélectionnés',
    myWork: 'Mes réalisations',
    showAllProjects: 'Voir tous les projets',
    showFeatured: 'Voir les projets phares',
    servicesTitle: 'Services',
    servicesHeading: 'Ce que je fais',
    skillsTitle: 'Outils & Compétences',
    skillsHeading: 'Mon expertise',
    education: 'Formation',
    interests: ['Français (courant)', 'Anglais (intermédiaire)', 'Football', 'Voyage', 'Musique'],
    certTitle: 'Formation continue',
    certHeading: 'Certifications',
    certIntro:
      'Certifications Coursera en IA générative, RAG (IBM) et mathématiques pour le machine learning (Imperial College London), vérifiables en ligne.',
    courseraPlatform: 'Plateforme Coursera',
    certTypeSpecialization: 'Spécialisation',
    certTypeCourse: 'Cours certifié',
    viewCertificate: 'Voir le certificat',
    processTitle: 'Mon processus',
    processHeading: 'Un processus simple et efficace',
    contactTitle: 'Contact',
    contactHeading: 'Un projet en tête ?',
    contactIntro:
      'Discutons de votre prochain projet. Je suis disponible pour des missions backend, IA et développement mobile.',
    formName: 'Nom complet',
    formEmail: 'Email',
    formMessage: 'Message',
    formNamePlaceholder: 'Votre nom',
    formEmailPlaceholder: 'votre@email.com',
    formMessagePlaceholder: 'Décrivez votre projet...',
    formSubmit: 'Envoyer le message',
    formRedirecting: 'Redirection...',
    mailSubject: 'Contact portfolio',
    mailNameLabel: 'Nom',
    footerQuickLinks: 'Liens rapides',
    footerFollow: 'Suivez-moi',
    footerLocation: 'Localisation',
    footerContact: 'Contact',
    labelAddress: 'Adresse',
    labelCity: 'Ville',
    labelCountry: 'Pays',
    labelTimezone: 'Fuseau horaire',
    labelEmail: 'E-mail',
    labelPhone: 'Téléphone',
    rights: 'Tous droits réservés.',
    designedBy: 'Conçu avec',
    designedByAuthor: 'par Kossi Senyo',
  },
  hero: {
    floatingCards: [
      { label: 'AGENT IA', title: 'Système RAG' },
      { label: 'API REST', title: 'Backend Flask' },
    ],
  },
  projects: {
    1: {
      title: 'TechMentor AI',
      category: 'Plateforme de mentorat IA',
      description:
        'Plateforme web de mentorat pour étudiants en informatique, intégrant un agent IA conversationnel basé sur du RAG.',
      stack: ['Next.js', 'Python', 'PostgreSQL', 'RAG', 'Docker'],
    },
    2: {
      title: 'Veloria AI',
      category: 'Assistance pédagogique IA',
      description:
        "Plateforme d'assistance pédagogique s'appuyant sur l'IA générative et le RAG pour répondre aux besoins des utilisateurs.",
      stack: ['Next.js', 'Spring Boot', 'IA générative', 'RAG'],
    },
    3: {
      title: 'EventHub',
      category: 'Application mobile',
      description: "Application mobile de découverte et de gestion d'événements technologiques.",
      stack: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase', 'Expo'],
    },
    4: {
      title: 'StockManager',
      category: 'Application web Flask',
      description:
        'Suivi des produits, quantités et valeur du stock avec ajout, consultation, modification et suppression depuis une interface web.',
      stack: ['Flask', 'Python', 'HTML/CSS', 'JSON'],
    },
    5: {
      title: 'Gestion des tâches',
      category: 'Application web Flask',
      description:
        'Organisation des tâches (création, liste, édition, suppression) avec persistance des données dans un fichier JSON côté serveur.',
      stack: ['Flask', 'Python', 'HTML/CSS', 'JSON'],
    },
  },
  services: [
    {
      icon: 'server',
      title: 'Développement Backend',
      description:
        'Conception et développement de APIs REST robustes avec Python, Flask, Java et Spring Boot.',
    },
    {
      icon: 'brain',
      title: 'Intelligence Artificielle',
      description:
        "Intégration d'agents IA, IA générative et systèmes RAG pour des solutions intelligentes.",
    },
    {
      icon: 'database',
      title: 'Bases de données',
      description:
        'Modélisation et optimisation de bases PostgreSQL, MySQL et MariaDB pour des performances optimales.',
    },
    {
      icon: 'smartphone',
      title: 'Applications Mobiles',
      description: "Développement d'applications mobiles cross-platform avec React Native et Expo.",
    },
  ],
  skills: {
    backend: 'Développement Backend',
    rest: 'APIs REST & CRUD',
    ai: 'Intelligence Artificielle',
    rag: 'Systèmes RAG',
    db: 'Bases de données',
    mobile: 'Développement Mobile',
  },
  processSteps: [
    {
      number: '01',
      title: 'Découvrir',
      description: 'Analyse des besoins métier et définition des objectifs techniques du projet.',
    },
    {
      number: '02',
      title: 'Planifier',
      description: 'Architecture système, choix technologiques et planification des sprints.',
    },
    {
      number: '03',
      title: 'Concevoir',
      description: 'Modélisation des données, design des APIs et prototypage des interfaces.',
    },
    {
      number: '04',
      title: 'Développer',
      description: 'Implémentation backend, intégration IA et développement des fonctionnalités.',
    },
    {
      number: '05',
      title: 'Livrer',
      description: 'Tests, déploiement Docker et documentation technique complète.',
    },
  ],
  certifications: {
    1: {
      title: 'Build RAG Applications: Get Started',
      issuer: 'IBM · Coursera',
      date: '3 juillet 2026',
      skills: ['RAG', 'Gradio', 'LlamaIndex', 'LangChain', 'Bases vectorielles'],
    },
    2: {
      title: 'Develop Generative AI Applications: Get Started',
      issuer: 'IBM · Coursera',
      date: '2 juillet 2026',
      skills: ['LangChain', 'Flask', 'Prompt Engineering', 'Agents IA'],
    },
    3: {
      title: 'Mathematics for Machine Learning',
      issuer: 'Imperial College London · Coursera',
      date: '20 mai 2026',
      skills: ['Algèbre linéaire', 'Calcul multivariable', 'PCA', 'Python', 'NumPy'],
    },
  },
  experience: {
    title: 'Stagiaire en développement backend Python',
    company: 'Numerum Dev Center',
    period: '2026',
    description: [
      "Mise en place d'APIs REST avec Flask pour des applications métiers.",
      'Conception de routes CRUD et intégration avec les bases de données.',
      "Participation aux échanges techniques de l'équipe pour l'amélioration continue.",
    ],
  },
  education: {
    school: 'École Polytechnique de Lomé (EPL)',
    degree: 'Licence en Génie Logiciel',
    period: '2023 - 2026',
  },
}

export default fr