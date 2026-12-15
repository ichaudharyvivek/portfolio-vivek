import type {
  EducationEntry,
  ExperienceEntry,
  NavLink,
  Project,
  ServiceItem,
  SkillsGroup,
  SocialLink,
} from './common.types'

/** Meta block from config: author, contact, location, socials */
export interface Meta {
  author: string
  email: string
  phone?: string
  location?: string
  socials: SocialLink[]
}

export interface HomeContent {
  title: string
  keywords: string[]
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
}

export interface AboutIntro {
  title: string
  subtitle: string
  bio: string
  resume?: { label: string; href: string }
}

export interface AboutSkill {
  name: string
  value: number
}

export interface AboutContent {
  intro: AboutIntro
  skills: AboutSkill[]
  services: ServiceItem[]
}

export interface ResumeContent {
  education: EducationEntry[]
  experience: ExperienceEntry[]
  skills: SkillsGroup[]
}

export interface WorkContent {
  featured: Project[]
  other?: Project[]
  archiveLink?: string
}

export interface ContactContent {
  title: string
  description: string
  ctaPrimary: { label: string; mailto: string }
}

export interface Content {
  nav?: NavLink[]
  home: HomeContent
  about: AboutContent
  resume: ResumeContent
  work: WorkContent
  contact: ContactContent
}

export interface DataConfig {
  meta: Meta
  content: Content
}
