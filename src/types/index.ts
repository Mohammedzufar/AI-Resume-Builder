export interface StepStatus {
  step: number;
  completed: boolean;
  artifactUploaded: boolean;
  artifactUrl?: string;
}

export interface BuildState {
  steps: StepStatus[];
  currentStep: number;
  lovableLink: string;
  githubLink: string;
  deployLink: string;
}

export interface StepContent {
  title: string;
  description: string;
  promptText: string;
}

// Resume Builder Types
export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Links {
  github: string;
  linkedin: string;
}

export interface CategorizedSkills {
  technical: string[];
  soft: string[];
  tools: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: CategorizedSkills;
  links: Links;
}

export const sampleResumeData: ResumeData = {
  personalInfo: {
    name: "Alex Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA"
  },
  summary: "Full-stack developer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and solving complex problems. Proven track record of delivering high-quality products in fast-paced environments.",
  education: [
    {
      id: "1",
      school: "Stanford University",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015",
      endDate: "2019"
    }
  ],
  experience: [
    {
      id: "1",
      company: "TechCorp Inc.",
      title: "Senior Software Engineer",
      location: "San Francisco, CA",
      startDate: "2021",
      endDate: "Present",
      description: "Led development of microservices architecture serving 1M+ users. Reduced API latency by 40% through optimization initiatives."
    },
    {
      id: "2",
      company: "StartupXYZ",
      title: "Software Engineer",
      location: "Palo Alto, CA",
      startDate: "2019",
      endDate: "2021",
      description: "Built core product features using React and Node.js. Collaborated with design team to implement responsive UI components."
    }
  ],
  projects: [
    {
      id: "1",
      name: "Open Source Dashboard",
      description: "A real-time analytics dashboard for monitoring system metrics. Built with React, D3.js, and WebSocket.",
      techStack: ["React", "D3.js", "WebSocket", "Node.js"],
      liveUrl: "",
      githubUrl: "github.com/alexchen/dashboard"
    }
  ],
  skills: {
    technical: ["TypeScript", "React", "Node.js", "Python", "AWS", "PostgreSQL", "GraphQL", "Docker"],
    soft: ["Team Leadership", "Problem Solving", "Communication"],
    tools: ["Git", "Docker", "AWS", "Figma"]
  },
  links: {
    github: "github.com/alexchen",
    linkedin: "linkedin.com/in/alexchen"
  }
};

// Template Types
export type ResumeTemplate = 'classic' | 'modern' | 'minimal';

export const TEMPLATE_STORAGE_KEY = 'resumeBuilderTemplate';

// Color Theme Types
export type ColorTheme = 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal';

export const COLOR_THEMES: Record<ColorTheme, string> = {
  teal: 'hsl(168, 60%, 40%)',
  navy: 'hsl(220, 60%, 35%)',
  burgundy: 'hsl(345, 60%, 35%)',
  forest: 'hsl(150, 50%, 30%)',
  charcoal: 'hsl(0, 0%, 25%)',
};

export const COLOR_THEME_STORAGE_KEY = 'resumeBuilderColorTheme';
