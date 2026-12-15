/** Shared types used across data config and components */

export interface NavLink {
  label: string
  path: string
}

export interface SocialLink {
  name: string
  href: string
}

export interface Project {
  title: string
  description: string
  tech: string[]
  githubUrl?: string
  featured?: boolean
}

export interface EducationDetails {
  cgpa?: string
  percentage?: string
  graduated: string
  location: string
}

export interface EducationEntry {
  institute: string
  degree: string
  details: EducationDetails
}

export interface ExperienceEntry {
  company: string
  role: string
  startDate: string
  bullets: string[]
}

export interface ContactItem {
  label: string
  value: string
  icon?: string
}

export interface ServiceItem {
  icon: string
  title: string
  description: string
}

export interface SkillsGroup {
  title: string
  items: string[]
}
