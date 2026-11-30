export const personalInfo = {
  name: 'Lokeshwaran Venkatesan',
  shortName: 'Lokeshwaran V',
  initials: 'LV',
  role: 'Full Stack Developer',
  location: 'Chennai, TN, India',
  email: 'sudhavenkat.lokesh@gmail.com',
  phone: '+91-91504 45698',
  linkedin: 'https://www.linkedin.com/in/lokeshwaran-venkatesan-fullstack-developer/',
  github: 'https://github.com/Lokeshwaran-V',
  availability: 'Open to Full Stack & Frontend Opportunities',
  summary:
    'Full Stack Developer with 4 years of experience, specializing in React.js, JavaScript, and modern frontend development, with 1+ years of hands-on experience in Java and Spring Boot. Experienced in building scalable full-stack applications, developing REST APIs, integrating frontend and backend services, and delivering performant, maintainable solutions.',
  heroHighlights: [
    { value: '4 Yrs', label: 'Engineering Experience' },
    { value: '+40%', label: 'User Engagement Lift' },
    { value: '-30%', label: 'Initial Page Load Time' },
    { value: '64%', label: 'Legacy Code Reduced' },
  ],
};

export const pillars = [
  {
    id: 'frontend',
    title: 'Modern Frontend Craft',
    description:
      'Building modular, accessible React.js & TypeScript interfaces with Redux Toolkit, RTK Query, and responsive CSS3 architecture.',
    icon: 'code',
  },
  {
    id: 'backend',
    title: 'Full Stack & REST APIs',
    description:
      'Designing Spring Boot RESTful services with JPA, MySQL, and JWT role-based authentication integrated cleanly with React workflows.',
    icon: 'server',
  },
  {
    id: 'performance',
    title: 'Performance & Maintainability',
    description:
      'Optimizing bundle size and render cycles through Lighthouse profiling, lazy loading, code splitting, and React memoization.',
    icon: 'shield',
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Redux Toolkit',
      'RTK Query',
      'Context API',
      'React Router',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Database',
    items: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring REST',
      'REST APIs',
      'JPA',
      'JDBC',
      'MySQL',
      'SQL',
    ],
  },
  {
    id: 'testing',
    label: 'Testing & Tooling',
    items: [
      'JWT Authentication',
      'Jest',
      'React Testing Library',
      'Unit Testing',
      'Git',
      'npm',
      'Vite',
      'CI/CD',
      'Jenkins',
      'Maven',
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture & Agile',
    items: [
      'Component-Based Architecture',
      'State Management',
      'Performance Optimization',
      'Code Splitting',
      'Lazy Loading',
      'Memoization',
      'Responsive Design',
      'Dynamic Routing',
      'API Routes',
      'Agile',
      'Scrum',
      'Jira',
    ],
  },
];

export const experiences = [
  {
    id: 'movate-fullstack',
    role: 'Engineer (Full Stack Developer)',
    company: 'Movate Technologies',
    location: 'Chennai, TN, IN',
    period: '12/2024 – 10/2025',
    type: 'Full Stack',
    bullets: [
      'Developed and enhanced React.js frontend features backed by Spring Boot REST APIs, enabling end-to-end workflows for creating, viewing, updating, and managing application data.',
      'Designed and implemented RESTful APIs using Spring Boot, with JPA and MySQL for data persistence, including entity relationships, repository queries, service-layer logic, and CRUD operations.',
      'Implemented JWT-based authentication and role-based authorization across frontend and backend, securing API endpoints and controlling access to application features based on user roles.',
      'Integrated React.js components with Spring Boot services, handling API requests, response mapping, validation, loading/error states, and frontend state updates to deliver complete user workflows.',
      'Collaborated with frontend, backend, QA, and cross-functional teams to troubleshoot defects, integrate API changes, validate end-to-end functionality, and deliver features through the development lifecycle.',
    ],
  },
  {
    id: 'movate-frontend',
    role: 'Engineer (Frontend Developer)',
    company: 'Movate Technologies',
    location: 'Chennai, TN, IN',
    period: '06/2024 – 11/2024',
    type: 'Frontend',
    bullets: [
      'Led the frontend implementation of customer-facing features, including Virtual Try-On (VTO) and Global Navigation redesign, contributing to a 40% improvement in user engagement and supporting overall product performance.',
      'Improved React.js rendering performance using React.memo, useMemo, useCallback, and efficient state management to minimize unnecessary re-renders and improve UI responsiveness.',
      'Refactored legacy React.js components and CSS, reducing the codebase from 5,000 to 1,800 lines while improving code maintainability, readability, and component structure.',
      'Reduced initial page load time by 30% through Lighthouse analysis, Chrome DevTools profiling, lazy loading, code splitting, and image optimization.',
    ],
  },
  {
    id: 'jasmin-frontend',
    role: 'Engineer (Frontend Developer)',
    company: 'Jasmin Infotech',
    location: 'Chennai, TN, IN',
    period: '06/2019 – 01/2022',
    type: 'Frontend',
    bullets: [
      'Developed 5+ reusable React.js components with Redux Toolkit for centralized state management, reducing code duplication by 25–30%; built modular UI patterns that improved maintainability and streamlined feature development.',
      'Optimized API interaction workflows, reducing redundant API calls by approximately 20% and improving application responsiveness and data-fetch performance; integrated REST APIs into dynamic, data-driven UI components.',
      'Developed reusable accordion-based product detail modules with REST API integration, deployed across 6+ product category pages, improving component reusability and consistency across the application.',
    ],
  },
];

export const projects = [
  {
    id: 'finance-dashboard',
    title: 'Smart Finance Dashboard',
    category: 'Live App',
    featured: true,
    subtitle: 'Personal Project · Personal Finance Management',
    description:
      'Responsive personal finance management application built to track income, expenses, transactions, and financial goals with interactive charts and centralized state.',
    impact: 'Live production web app deployed on Vercel with responsive data visualizations.',
    tech: ['React.js', 'Redux Toolkit', 'Recharts', 'JavaScript (ES6+)', 'CSS3'],
    liveUrl: 'https://lv-smart-finance-dashboard.vercel.app/',
    repoUrl: 'https://github.com/Lokeshwaran-V',
  },
  {
    id: 'vto-global-nav',
    title: 'Virtual Try-On & Global Navigation',
    category: 'Frontend',
    featured: false,
    subtitle: 'Enterprise Feature · Movate Technologies',
    description:
      'Led frontend delivery of customer-facing Virtual Try-On (VTO) and Global Navigation redesign, paired with systematic Lighthouse profiling and legacy React/CSS refactoring.',
    impact: '+40% user engagement, -30% initial load time, and 5,000 → 1,800 lines refactored.',
    tech: ['React.js', 'React.memo', 'Code Splitting', 'Lazy Loading', 'Lighthouse'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'jwt-rbac-platform',
    title: 'JWT-Secured Full-Stack Workflow Portal',
    category: 'Full Stack',
    featured: false,
    subtitle: 'Enterprise Platform · Movate Technologies',
    description:
      'End-to-end full-stack CRUD and workflow system connecting React.js UI components to Spring Boot REST APIs with JPA/MySQL persistence and role-based access control.',
    impact: 'Secured multi-role access across frontend routes and Spring Security API endpoints.',
    tech: ['React.js', 'Java', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'MySQL'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'modular-product-ui',
    title: 'Modular Product UI & API Layer',
    category: 'Frontend',
    featured: false,
    subtitle: 'Enterprise Component Library · Jasmin Infotech',
    description:
      'Engineered 5+ reusable React.js components with Redux Toolkit and accordion-based product detail modules integrated with REST APIs across 6+ product category pages.',
    impact: '25–30% less code duplication and ~20% reduction in redundant API calls.',
    tech: ['React.js', 'Redux Toolkit', 'REST APIs', 'Component Architecture'],
    liveUrl: null,
    repoUrl: null,
  },
];

export const education = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    note: 'Full Time / Lateral Entry',
    institution: 'Alpha College of Engineering',
    location: 'Chennai, TN, IN',
    period: '11/2021 – 05/2024',
  },
  {
    id: 'diploma-eee',
    degree: 'Diploma — Electrical and Electronics Engineering',
    note: null,
    institution: 'Central Polytechnic College',
    location: 'Chennai, TN, IN',
    period: '06/2016 – 05/2019',
  },
];
