import { ResumeData } from '@/types';

export interface ValidationResult {
  isComplete: boolean;
  warnings: string[];
}

export function validateResume(resume: ResumeData): ValidationResult {
  const warnings: string[] = [];

  // Check for name
  if (!resume.personalInfo.name.trim()) {
    warnings.push('Name is missing');
  }

  // Check for at least one project or experience
  const hasExperience = resume.experience.some(e => e.company || e.title);
  const hasProjects = resume.projects.some(p => p.name);
  
  if (!hasExperience && !hasProjects) {
    warnings.push('No work experience or projects added');
  }

  return {
    isComplete: warnings.length === 0,
    warnings
  };
}

// Helper function for backward compatibility
export function getTotalSkills(resume: ResumeData): number {
  return resume.skills.technical.length + resume.skills.soft.length + resume.skills.tools.length;
}

export function getValidationMessage(result: ValidationResult): string | null {
  if (result.isComplete) return null;
  return 'Your resume may look incomplete.';
}
