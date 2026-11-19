/**
 * Skill categories. `icon` maps to a Lucide icon in Skills.jsx.
 * No proficiency percentages or expertise claims are included by design.
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & interactions',
    icon: 'LayoutTemplate',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Servers & APIs',
    icon: 'Server',
    skills: ['Java', 'Core Java', 'Advanced Java', 'Spring Boot', 'REST APIs'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform apps',
    icon: 'Smartphone',
    skills: ['Flutter', 'Dart', 'Android App Development'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Data & persistence',
    icon: 'Database',
    skills: ['MySQL', 'Firebase', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Workflow & tooling',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio'],
  },
]
