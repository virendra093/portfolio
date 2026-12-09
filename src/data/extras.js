// Learning log, timeline, extracurriculars and idea board.
// status: 'done' | 'in-progress' | 'planned'. Keep it honest.

export const learningLog = [
  { topic: 'Core Java & OOP', status: 'in-progress', note: 'Classes, inheritance, polymorphism, abstraction, exceptions', link: '' },
  { topic: 'Collections Framework', status: 'in-progress', note: 'List, Set, Map, Queue families and internals', link: '' },
  { topic: 'Java 8+ (Lambdas & Streams)', status: 'planned', note: 'Functional interfaces, streams, Optional', link: '' },
  { topic: 'JDBC', status: 'in-progress', note: 'Connection, PreparedStatement, ResultSet, transactions', link: '' },
  { topic: 'Hibernate / JPA', status: 'planned', note: 'Entities, mappings, lazy vs eager, N+1', link: '' },
  { topic: 'Servlet & JSP', status: 'planned', note: 'Lifecycle, request handling, sessions', link: '' },
  { topic: 'SQL', status: 'in-progress', note: 'Joins, group by, subqueries, indexes', link: '' },
  { topic: 'JavaScript & DOM', status: 'in-progress', note: 'Functions, arrays, DOM, events', link: '' },
  { topic: 'HTML, CSS, Tailwind, Bootstrap', status: 'in-progress', note: 'Layouts, responsive design, utility-first CSS', link: '' },
  { topic: 'Spring Boot REST', status: 'planned', note: 'Controllers, services, validation, JWT', link: '' },
  { topic: 'Data Structures & Algorithms', status: 'in-progress', note: 'Daily LeetCode practice by pattern', link: '' },
]

export const timeline = [
  {
    when: '2022 - 2026',
    title: 'B.E. / B.Tech in Computer Engineering',
    place: '[YOUR COLLEGE], Pune',
    detail: '[ADD CGPA / percentage if strong, key subjects, academic highlights]',
    type: 'education',
  },
  {
    when: '[YEAR]',
    title: '[INTERNSHIP / TRAINING / COURSE]',
    place: '[ORGANISATION]',
    detail: '[WHAT YOU DID. Delete this entry if you have none.]',
    type: 'experience',
  },
  {
    when: '[YEAR]',
    title: '[CERTIFICATION]',
    place: '[ISSUER]',
    detail: '[Delete if none]',
    type: 'certification',
  },
]

export const beyondCode = [
  { title: '[HOBBY / INTEREST]', text: '[One honest sentence about it and what it taught you.]' },
  { title: '[CLUB / VOLUNTEERING / EVENT]', text: '[What you did, with real details.]' },
  { title: 'Writing & LinkedIn', text: 'I share what I learn: project demos, interview lessons and notes.' },
  { title: '[HACKATHON / COMPETITION]', text: '[Delete this card if you have nothing to add. A short real section beats a padded one.]' },
]

export const ideas = [
  { title: 'Campus Placement Prep Hub', text: 'A free tracker and resource hub for students preparing for off-campus hiring.' },
  { title: 'Small Business Inventory API', text: 'A simple, well-documented backend for local shops to manage stock and bills.' },
  { title: 'Open-source Java Learning Visuals', text: 'Community-built animations of Java internals for students.' },
  { title: 'Your idea here', text: 'Have something in mind? Pitch it and let us see if we can build it together.' },
]
