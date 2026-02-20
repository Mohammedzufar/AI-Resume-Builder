import { ResumeData } from '@/types';

export interface ATSScoreResult {
  score: number;
  breakdown: {
    summaryScore: number;
    projectsScore: number;
    experienceScore: number;
    skillsScore: number;
    linksScore: number;
    measurableImpactScore: number;
    educationScore: number;
  };
  suggestions: string[];
}

export function calculateATSScore(resume: ResumeData): ATSScoreResult {
  let score = 0;
  const breakdown = {
    summaryScore: 0,
    projectsScore: 0,
    experienceScore: 0,
    skillsScore: 0,
    linksScore: 0,
    measurableImpactScore: 0,
    educationScore: 0,
  };
  const suggestions: string[] = [];

  // 1. Summary length check (40-120 words = +15)
  const summaryWords = resume.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
  if (summaryWords >= 40 && summaryWords <= 120) {
    score += 15;
    breakdown.summaryScore = 15;
  } else {
    if (summaryWords < 40) {
      suggestions.push('Write a stronger summary (40–120 words).');
    } else if (summaryWords > 120) {
      suggestions.push('Shorten your summary to under 120 words.');
    }
  }

  // 2. At least 2 projects (+10)
  if (resume.projects.length >= 2) {
    score += 10;
    breakdown.projectsScore = 10;
  } else {
    suggestions.push('Add at least 2 projects.');
  }

  // 3. At least 1 experience entry (+10)
  if (resume.experience.length >= 1) {
    score += 10;
    breakdown.experienceScore = 10;
  } else {
    suggestions.push('Add at least 1 work experience entry.');
  }

  // 4. Skills list has >= 8 items total (+10)
  const technicalSkills = resume.skills?.technical || [];
  const softSkills = resume.skills?.soft || [];
  const toolsSkills = resume.skills?.tools || [];
  const totalSkills = technicalSkills.length + softSkills.length + toolsSkills.length;
  if (totalSkills >= 8) {
    score += 10;
    breakdown.skillsScore = 10;
  } else {
    suggestions.push(`Add more skills (target 8+, currently ${totalSkills}).`);
  }

  // 5. GitHub or LinkedIn link exists (+10)
  if (resume.links.github.trim() || resume.links.linkedin.trim()) {
    score += 10;
    breakdown.linksScore = 10;
  } else {
    suggestions.push('Add GitHub or LinkedIn link.');
  }

  // 6. Any experience/project bullet contains a number (%, X, k, etc.) (+15)
  const hasMeasurableImpact = checkForMeasurableImpact(resume);
  if (hasMeasurableImpact) {
    score += 15;
    breakdown.measurableImpactScore = 15;
  } else {
    suggestions.push('Add measurable impact (numbers) in bullets.');
  }

  // 7. Education section has complete fields (+10)
  const hasCompleteEducation = resume.education.some(edu => 
    edu.school.trim() && edu.degree.trim() && edu.field.trim()
  );
  if (hasCompleteEducation) {
    score += 10;
    breakdown.educationScore = 10;
  } else {
    suggestions.push('Complete education section with school, degree, and field.');
  }

  // Cap at 100
  const finalScore = Math.min(score, 100);

  // Limit suggestions to 3 max, prioritize by importance
  const prioritizedSuggestions = suggestions.slice(0, 3);

  return {
    score: finalScore,
    breakdown,
    suggestions: prioritizedSuggestions,
  };
}

function checkForMeasurableImpact(resume: ResumeData): boolean {
  // Pattern to match numbers, percentages, multipliers (k, x), currency
  const numberPattern = /\d+%?|\d+\.\d+|\d+\s*[kx]|\$\d+|\d+\s*(million|thousand|hundred)/i;

  // Check experience descriptions
  for (const exp of resume.experience) {
    if (numberPattern.test(exp.description)) {
      return true;
    }
  }

  // Check project descriptions
  for (const proj of resume.projects) {
    if (numberPattern.test(proj.description)) {
      return true;
    }
  }

  return false;
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Work';
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-blue-500';
  if (score >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
}
