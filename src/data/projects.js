// =====================================================================
// PROJECTS: one object per project. A case-study page is generated
// automatically at /projects/<slug>.
// status: 'live' | 'in-progress' | 'planned'
// Leave live/repo as '' until they exist. Buttons then show "Coming soon".
// The text below describes the PLANNED scope. Rewrite it with what you
// really built, including real challenges and learnings.
// =====================================================================

export const projects = [
  {
    slug: 'job-application-tracker',
    title: 'Job Application Tracker',
    tagline: 'Track every application, stage and interview note in one dashboard.',
    status: 'in-progress',
    featured: true,
    live: '',
    repo: '',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'JavaScript', 'Tailwind CSS'],
    problem:
      'Fresher job searches involve dozens of applications across many platforms. Spreadsheets get messy and follow-ups are forgotten.',
    solution:
      'A full-stack app with a secure REST API and a clean dashboard where each application moves through stages (applied, online test, interview, offer, rejected) with notes and reminders.',
    features: [
      'JWT-based login and registration',
      'CRUD for applications with status pipeline',
      'Interview notes and follow-up reminders',
      'Dashboard with counts per stage',
      'Search, filter and pagination',
    ],
    architecture: ['Browser (HTML / JS / Tailwind)', 'REST API (Spring Boot)', 'Service layer', 'JPA / Hibernate', 'PostgreSQL'],
    challenges: ['[ADD A REAL CHALLENGE, e.g. securing endpoints with JWT]'],
    learnings: ['[ADD WHAT YOU LEARNED]'],
    next: ['Email reminders', 'Docker deployment', 'Unit and integration tests'],
  },
  {
    slug: 'java-internals-visualizer',
    title: 'Java Internals Visualizer',
    tagline: 'Interactive animations of HashMap, ArrayList and sorting algorithms.',
    status: 'live',
    featured: true,
    live: '/#playground', // the playground on this site is a working preview
    repo: '',
    stack: ['JavaScript', 'React', 'Tailwind CSS', 'Framer Motion'],
    problem:
      'Concepts like hash collisions, resizing and algorithm steps are hard to picture from text alone, which is why they are interview favourites.',
    solution:
      'Small, focused visualizers that let you add keys, watch buckets fill, see resizing happen and step through sorting algorithms at your own speed.',
    features: [
      'HashMap: hashing, bucket index, collisions, resize at load factor 0.75',
      'ArrayList: capacity growth and element copying',
      'Sorting: bubble, selection, insertion, quick sort with speed control',
    ],
    architecture: ['React components', 'Pure logic modules (hash, sort steps)', 'Animated rendering (Framer Motion)'],
    challenges: ['[ADD A REAL CHALLENGE, e.g. modelling Java String.hashCode in JavaScript]'],
    learnings: ['Teaching a concept forces you to understand it deeply.'],
    next: ['TreeMap / red-black tree view', 'LinkedList and PriorityQueue visuals', 'Shareable links'],
  },
  {
    slug: 'library-management-jpa',
    title: 'Library Management (Hibernate / JPA)',
    tagline: 'Layered CRUD application with clean architecture and tests.',
    status: 'planned',
    featured: false,
    live: '',
    repo: '',
    stack: ['Java', 'Hibernate / JPA', 'PostgreSQL', 'Maven', 'JUnit', 'Docker'],
    problem:
      'Small libraries and institutes still track books and members manually, which causes lost records and overdue returns.',
    solution:
      'A layered application (controller, service, repository) with entity relationships, validation and a Dockerised setup that anyone can run with one command.',
    features: [
      'Books, members and loans with entity relationships',
      'Overdue calculation and search',
      'Validation and global exception handling',
      'Unit tests with JUnit',
    ],
    architecture: ['Controller', 'Service', 'Repository (JPA)', 'PostgreSQL'],
    challenges: ['[ADD A REAL CHALLENGE, e.g. solving the N+1 query problem]'],
    learnings: ['[ADD WHAT YOU LEARNED]'],
    next: ['Role-based access', 'CI with GitHub Actions'],
  },
]

export const allTech = [...new Set(projects.flatMap((p) => p.stack))].sort()
