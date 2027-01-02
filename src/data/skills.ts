import type { Achievement, SkillGroup, StudyItem } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages & Frameworks',
    skills: ['C#', '.NET', 'JavaScript', 'Python', 'Java', 'Flutter', 'Dart', 'Angular', 'React'],
  },
  { title: 'Systems & Data', skills: ['SQL Server', 'MySQL', 'REST APIs', 'Firebase', 'System Design', 'DSA'] },
  {
    title: 'Delivery & Operations',
    skills: ['Git', 'GitHub', 'Jenkins', 'PowerShell', 'IIS', 'Windows Server', 'OAuth 2.0', 'OIDC'],
  },
]

export const studyItems: StudyItem[] = [
  {
    label: '01 / FOUNDATIONS',
    title: 'Data Structures & Algorithms',
    description: 'Building repeatable problem-solving skills through core structures, complexity, and implementation.',
  },
  {
    label: '02 / ARCHITECTURE',
    title: 'System Design',
    description: 'Studying scalable service boundaries, data flows, reliability, and operational trade-offs.',
  },
  {
    label: '03 / ENGINEERING',
    title: 'Backend Engineering',
    description:
      'Developing stronger foundations in APIs, databases, enterprise integrations, and maintainable services.',
  },
  {
    label: '04 / EMERGING',
    title: 'AI & LLM Engineering',
    description: 'Exploring grounded AI-assisted workflows, controlled retrieval, and practical software integration.',
  },
]

export const achievements: Achievement[] = [
  { title: 'MLH Fellowship', description: 'Selected as one of 30 fellows from a pool of more than 5,000 applicants.' },
  {
    title: 'Smart India Internal Hackathon',
    description: 'Ranked among the top 10 college teams out of 40+ participating teams.',
  },
  { title: 'IEEE Mega Project', description: 'Placed within the top 5 ranks out of 40+ participating projects.' },
]
