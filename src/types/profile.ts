export interface Profile {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  bio: string
  location: string
  website: string
  avatar: string
  socialLinks: {
    twitter?: string
    linkedin?: string
    github?: string
    instagram?: string
  }
  skills: string[]
  experience: Experience[]
  education: Education[]
  createdAt: string
  updatedAt: string
}

export interface Experience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate?: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  field: string
  startDate: string
  endDate?: string
  current: boolean
  description: string
}

export interface ProfileFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  bio: string
  location: string
  website: string
  avatar: string
  socialLinks: {
    twitter: string
    linkedin: string
    github: string
    instagram: string
  }
  skills: string[]
}