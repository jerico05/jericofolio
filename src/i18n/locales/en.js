const en = {
  meta: {
    title: 'Kossi Senyo | Backend Developer & AI Engineer',
    description: 'Portfolio of Koudozian Kossi Senyo - Backend Developer & AI Engineer',
  },
  profile: {
    roleSubtitle: 'Backend & AI Engineer',
    titleLead: 'Backend Developer &',
    titleAccent: 'Artificial Intelligence',
    bio: 'Specialized in building web and mobile applications and integrating artificial intelligence solutions. I design robust, scalable systems tailored to real business needs.',
    stats: [
      { value: '2+', label: 'Years of experience' },
      { value: '5+', label: 'Projects delivered' },
      { value: '3+', label: 'AI technologies' },
    ],
    footerTagline:
      'Backend Developer & AI Engineer focused on building intelligent, scalable solutions.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    certifications: 'Certifications',
    process: 'Process',
    contact: 'Contact',
  },
  ui: {
    contactMe: 'Get in touch',
    menu: 'Menu',
    switchLanguage: 'Change language',
    networks: 'Social',
    hello: 'HELLO, I AM',
    viewProjects: 'View my work',
    downloadCv: 'Download CV',
    selectedProjects: 'Featured work',
    myWork: 'Selected projects',
    showAllProjects: 'View all projects',
    showFeatured: 'View featured projects',
    servicesTitle: 'Services',
    servicesHeading: 'What I do',
    skillsTitle: 'Tools & Skills',
    skillsHeading: 'My expertise',
    education: 'Education',
    interests: ['French (fluent)', 'English (intermediate)', 'Football', 'Travel', 'Music'],
    certTitle: 'Continuous learning',
    certHeading: 'Certifications',
    certIntro:
      'Coursera credentials in generative AI, RAG (IBM), and mathematics for machine learning (Imperial College London), all verifiable online.',
    courseraPlatform: 'Coursera platform',
    certTypeSpecialization: 'Specialization',
    certTypeCourse: 'Verified course',
    viewCertificate: 'View certificate',
    processTitle: 'My process',
    processHeading: 'A simple, effective process',
    contactTitle: 'Contact',
    contactHeading: 'Have a project in mind?',
    contactIntro:
      'Let’s talk about your next project. I’m available for backend, AI, and mobile development work.',
    formName: 'Full name',
    formEmail: 'Email',
    formMessage: 'Message',
    formNamePlaceholder: 'Your name',
    formEmailPlaceholder: 'you@email.com',
    formMessagePlaceholder: 'Tell me about your project...',
    formSubmit: 'Send message',
    formRedirecting: 'Redirecting...',
    mailSubject: 'Portfolio contact',
    mailNameLabel: 'Name',
    footerQuickLinks: 'Quick links',
    footerFollow: 'Follow me',
    footerNewsletter: 'Newsletter',
    footerNewsletterHint: 'Stay updated on my latest projects.',
    footerEmailPlaceholder: 'Your email',
    rights: 'All rights reserved.',
    designedBy: 'Designed with',
    designedByAuthor: 'by Kossi Senyo',
  },
  hero: {
    floatingCards: [
      { label: 'AI AGENT', title: 'RAG System' },
      { label: 'REST API', title: 'Flask Backend' },
    ],
  },
  projects: {
    1: {
      title: 'TechMentor AI',
      category: 'AI mentoring platform',
      description:
        'Web mentoring platform for computer science students, featuring a conversational AI agent powered by RAG.',
      stack: ['Next.js', 'Python', 'PostgreSQL', 'RAG', 'Docker'],
    },
    2: {
      title: 'Veloria AI',
      category: 'AI learning assistant',
      description:
        'Educational assistance platform using generative AI and RAG to support learners and answer their questions.',
      stack: ['Next.js', 'Spring Boot', 'Generative AI', 'RAG'],
    },
    3: {
      title: 'EventHub',
      category: 'Mobile application',
      description: 'Mobile app to discover and manage technology events.',
      stack: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase', 'Expo'],
    },
    4: {
      title: 'StockManager',
      category: 'Flask web app',
      description:
        'Inventory tracking for products, quantities, and stock value with full CRUD through a web interface.',
      stack: ['Flask', 'Python', 'HTML/CSS', 'JSON'],
    },
    5: {
      title: 'Task Manager',
      category: 'Flask web app',
      description:
        'Task organization (create, list, edit, delete) with server-side JSON file persistence.',
      stack: ['Flask', 'Python', 'HTML/CSS', 'JSON'],
    },
  },
  services: [
    {
      icon: 'server',
      title: 'Backend Development',
      description: 'Design and build robust REST APIs with Python, Flask, Java, and Spring Boot.',
    },
    {
      icon: 'brain',
      title: 'Artificial Intelligence',
      description: 'AI agents, generative AI, and RAG systems for intelligent products.',
    },
    {
      icon: 'database',
      title: 'Databases',
      description: 'PostgreSQL, MySQL, and MariaDB modeling and optimization for performance.',
    },
    {
      icon: 'smartphone',
      title: 'Mobile Applications',
      description: 'Cross-platform mobile apps with React Native and Expo.',
    },
  ],
  skills: {
    backend: 'Backend Development',
    rest: 'REST APIs & CRUD',
    ai: 'Artificial Intelligence',
    rag: 'RAG Systems',
    db: 'Databases',
    mobile: 'Mobile Development',
  },
  processSteps: [
    {
      number: '01',
      title: 'Discover',
      description: 'Business needs analysis and technical goal definition.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'System architecture, technology choices, and sprint planning.',
    },
    {
      number: '03',
      title: 'Design',
      description: 'Data modeling, API design, and interface prototyping.',
    },
    {
      number: '04',
      title: 'Build',
      description: 'Backend implementation, AI integration, and feature development.',
    },
    {
      number: '05',
      title: 'Deliver',
      description: 'Testing, Docker deployment, and technical documentation.',
    },
  ],
  certifications: {
    1: {
      title: 'Build RAG Applications: Get Started',
      issuer: 'IBM · Coursera',
      date: 'July 3, 2026',
      skills: ['RAG', 'Gradio', 'LlamaIndex', 'LangChain', 'Vector databases'],
    },
    2: {
      title: 'Develop Generative AI Applications: Get Started',
      issuer: 'IBM · Coursera',
      date: 'July 2, 2026',
      skills: ['LangChain', 'Flask', 'Prompt Engineering', 'AI Agents'],
    },
    3: {
      title: 'Mathematics for Machine Learning',
      issuer: 'Imperial College London · Coursera',
      date: 'May 20, 2026',
      skills: ['Linear Algebra', 'Multivariate Calculus', 'PCA', 'Python', 'NumPy'],
    },
  },
  experience: {
    title: 'Backend Python Development Intern',
    company: 'Numerum Dev Center',
    period: '2026',
    description: [
      'Built Flask REST APIs for business applications.',
      'Designed CRUD routes and database integration.',
      'Contributed to team technical discussions for continuous service improvement.',
    ],
  },
  education: {
    school: 'École Polytechnique de Lomé (EPL)',
    degree: 'Bachelor in Software Engineering',
    period: '2023 - 2026',
  },
}

export default en