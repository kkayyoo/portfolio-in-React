export interface Project {
  name: string
  logo: string        // filename only, e.g. "fage.svg"
  platform?: string
  role: string
  award?: string
  url: string
}

export interface Skill {
  name: string
  icon: string        // devicon CSS class, e.g. "devicon-react-original colored"
}

export interface Experience {
  company: string
  role: string
  period: string
  description: string
}

export interface HobbyBlock {
  title: string
  highlights: string[]
  description: string
  images: string[]    // filenames in public/about/
}
