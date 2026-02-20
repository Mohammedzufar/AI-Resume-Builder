import { ResumeData } from '@/types';

export interface ATSScoreResult {
  score: number;
  maxScore: number;
  breakdown: {
    name: number;
    email: number;
    phone: number;
    linkedin: number;
    github: number;
    summary: number;
    summaryActionVerbs: number;
    experience: number;
    education: number;
    skills: number;
    projects: number;
  };
  suggestions: string[];
  label: string;
  color: string;
}

const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved', 'created',
  'optimized', 'automated', 'managed', 'spearheaded', 'architected', 'engineered',
  'launched', 'delivered', 'achieved', 'increased', 'reduced', 'streamlined',
  'collaborated', 'mentored', 'trained', 'coordinated', 'executed', 'resolved',
  'enhanced', 'refactored', 'deployed', 'integrated', 'tested', 'maintained',
  'analyzed', 'researched', 'presented', 'documented', 'supported', 'monitored',
  'directed', 'oversaw', 'facilitated', 'generated', 'produced', 'established'
];

export function calculateATSScore(resume: ResumeData): ATSScoreResult {
  const breakdown = {
    name: 0,
    email: 0,
    phone: 0,
    linkedin: 0,
    github: 0,
    summary: 0,
    summaryActionVerbs: 0,
    experience: 0,
    education: 0,
    skills: 0,
    projects: 0,
  };
  
  const suggestions: string[] = [];

  // +10 if name provided
  if (resume.personalInfo.name.trim()) {
    breakdown.name = 10;
  } else {
    suggestions.push('Add your name (+10 points)');
  }

  // +10 if email provided
  if (resume.personalInfo.email.trim()) {
    breakdown.email = 10;
  } else {
    suggestions.push('Add your email address (+10 points)');
  }

  // +5 if phone provided
  if (resume.personalInfo.phone.trim()) {
    breakdown.phone = 5;
  } else {
    suggestions.push('Add your phone number (+5 points)');
  }

  // +5 if LinkedIn provided
  if (resume.links.linkedin.trim()) {
    breakdown.linkedin = 5;
  } else {
    suggestions.push('Add your LinkedIn profile (+5 points)');
  }

  // +5 if GitHub provided
  if (resume.links.github.trim()) {
    breakdown.github = 5;
  } else {
    suggestions.push('Add your GitHub profile (+5 points)');
  }

  // +10 if summary > 50 chars
  const summaryLength = resume.summary.trim().length;
  if (summaryLength > 50) {
    breakdown.summary = 10;
  } else {
    suggestions.push('Write a longer summary (50+ characters) (+10 points)');
  }

  // +10 if summary contains action verbs
  const summaryLower = resume.summary.toLowerCase();
  const hasActionVerb = ACTION_VERBS.some(verb => summaryLower.includes(verb));
  if (hasActionVerb) {
    breakdown.summaryActionVerbs = 10;
  } else if (summaryLength > 0) {
    suggestions.push('Add action verbs to your summary (built, led, designed...) (+10 points)');
  }

  // +15 if at least 1 experience entry with bullets/description
  const hasExperienceWithBullets = resume.experience.some(exp => 
    exp.company && exp.title && exp.description.trim().length > 10
  );
  if (hasExperienceWithBullets) {
    breakdown.experience = 15;
  } else {
    suggestions.push('Add work experience with description (+15 points)');
  }

  // +10 if at least 1 education entry
  const hasEducation = resume.education.some(edu => edu.school.trim());
  if (hasEducation) {
    breakdown.education = 10;
  } else {
    suggestions.push('Add your education (+10 points)');
  }

  // +10 if at least 5 skills added
  const totalSkills = (resume.skills?.technical?.length || 0) + 
                      (resume.skills?.soft?.length || 0) + 
                      (resume.skills?.tools?.length || 0);
  if (totalSkills >= 5) {
    breakdown.skills = 10;
  } else {
    suggestions.push(`Add more skills (${5 - totalSkills} needed for +10 points)`);
  }

  // +10 if at least 1 project added
  const hasProject = resume.projects.some(proj => proj.name.trim());
  if (hasProject) {
    breakdown.projects = 10;
  } else {
    suggestions.push('Add at least one project (+10 points)');
  }

  // Calculate total score
  const score = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
  const maxScore = 100;

  // Determine label and color
  let label: string;
  let color: string;
  
  if (score <= 40) {
    label = 'Needs Work';
    color = '#EF4444'; // Red
  } else if (score <= 70) {
    label = 'Getting There';
    color = '#F59E0B'; // Amber
  } else {
    label = 'Strong Resume';
    color = '#10B981'; // Green
  }

  return {
    score,
    maxScore,
    breakdown,
    suggestions,
    label,
    color,
  };
}
