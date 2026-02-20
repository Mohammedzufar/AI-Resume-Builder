'use client';

import { ResumeData, ResumeTemplate, TEMPLATE_STORAGE_KEY, ColorTheme, COLOR_THEME_STORAGE_KEY } from '@/types';

const STORAGE_KEY = 'resumeBuilderData';

export const defaultResumeData: ResumeData = {
  personalInfo: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: { technical: [], soft: [], tools: [] },
  links: { github: '', linkedin: '' },
};

export function saveResumeData(data: ResumeData): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}

function migrateSkills(skills: unknown): ResumeData['skills'] {
  // If skills is an array (old format), convert to new format
  if (Array.isArray(skills)) {
    return {
      technical: skills,
      soft: [],
      tools: []
    };
  }
  // If skills is already an object with categories, return as-is
  if (skills && typeof skills === 'object' && !Array.isArray(skills)) {
    const s = skills as Record<string, unknown>;
    return {
      technical: Array.isArray(s.technical) ? s.technical : [],
      soft: Array.isArray(s.soft) ? s.soft : [],
      tools: Array.isArray(s.tools) ? s.tools : []
    };
  }
  // Default fallback
  return { technical: [], soft: [], tools: [] };
}

function migrateProjects(projects: unknown): ResumeData['projects'] {
  if (!Array.isArray(projects)) return [];
  
  return projects.map(proj => {
    // If project has old 'link' field, migrate it
    if (proj && typeof proj === 'object' && 'link' in proj && !('githubUrl' in proj)) {
      return {
        ...proj,
        techStack: [],
        liveUrl: '',
        githubUrl: proj.link || ''
      };
    }
    // Ensure techStack exists
    if (proj && typeof proj === 'object' && !proj.techStack) {
      return { ...proj, techStack: [] };
    }
    return proj;
  });
}

export function loadResumeData(): ResumeData {
  if (typeof window === 'undefined') {
    return defaultResumeData;
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      
      // Migrate old data format to new format
      return {
        personalInfo: parsed.personalInfo || defaultResumeData.personalInfo,
        summary: parsed.summary || '',
        education: Array.isArray(parsed.education) ? parsed.education : [],
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        projects: migrateProjects(parsed.projects),
        skills: migrateSkills(parsed.skills),
        links: parsed.links || defaultResumeData.links
      };
    } catch {
      return defaultResumeData;
    }
  }
  return defaultResumeData;
}

export function clearResumeData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// Template storage functions
export function saveTemplate(template: ResumeTemplate): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TEMPLATE_STORAGE_KEY, template);
  }
}

export function loadTemplate(): ResumeTemplate {
  if (typeof window === 'undefined') {
    return 'classic';
  }
  
  const stored = localStorage.getItem(TEMPLATE_STORAGE_KEY);
  if (stored && ['classic', 'modern', 'minimal'].includes(stored)) {
    return stored as ResumeTemplate;
  }
  return 'classic';
}

// Color theme storage functions
export function saveColorTheme(color: ColorTheme): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(COLOR_THEME_STORAGE_KEY, color);
  }
}

export function loadColorTheme(): ColorTheme {
  if (typeof window === 'undefined') {
    return 'teal';
  }
  
  const stored = localStorage.getItem(COLOR_THEME_STORAGE_KEY);
  const validColors: ColorTheme[] = ['teal', 'navy', 'burgundy', 'forest', 'charcoal'];
  if (stored && validColors.includes(stored as ColorTheme)) {
    return stored as ColorTheme;
  }
  return 'teal';
}
