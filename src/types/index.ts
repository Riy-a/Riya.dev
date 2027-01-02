export interface Project {
  number: string
  kind: string
  title: string
  status: string
  description: string
  technologies: string[]
  detailSummary: string
  detail: { problem: string; contribution: string; challenge: string }
  action?: { label: string; href: string }
}

export interface ExperienceEntry {
  date: string
  title: string
  place: string
  status: 'Ongoing' | 'Completed'
  description: string
  detailsTitle: string
  details: string[]
  workList?: string[]
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface StudyItem {
  label: string
  title: string
  description: string
}

export interface Achievement {
  title: string
  description: string
}
