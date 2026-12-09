// level: 'strong' | 'working' | 'learning'. Be honest. Interviewers will test these.
export const skillGroups = [
  {
    title: 'Languages & Core',
    items: [
      { name: 'Java', level: 'strong' },
      { name: 'OOP', level: 'strong' },
      { name: 'Collections Framework', level: 'strong' },
      { name: 'SQL', level: 'strong' },
      { name: 'JavaScript', level: 'strong' },
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'JDBC', level: 'strong' },
      { name: 'Hibernate', level: 'strong' },
      { name: 'Servlet / JSP', level: 'working' },
      { name: 'Spring Boot', level: 'working' },
      { name: 'PostgreSQL', level: 'working' },
      { name: 'REST APIs', level: 'working' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'HTML & CSS', level: 'strong' },
      { name: 'Tailwind CSS', level: 'working' },
      { name: 'Bootstrap', level: 'working' },
      { name: 'React', level: 'working' },
    ],
  },
  {
    title: 'Tools & Practice',
    items: [
      { name: 'Git & GitHub', level: 'working' },
      { name: 'Maven', level: 'working' },
      { name: 'Eclipse / VS Code', level: 'strong' },
      { name: 'Docker', level: 'learning' },
      { name: 'Data Structures & Algorithms', level: 'learning' },
    ],
  },
]

export const allSkillNames = skillGroups.flatMap((g) => g.items.map((s) => s.name))

export const levelMeta = {
  strong: { label: 'Strong', dots: 3 },
  working: { label: 'Working knowledge', dots: 2 },
  learning: { label: 'Learning', dots: 1 },
}
