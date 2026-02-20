import { ResumeData } from '@/types';

export function generatePlainTextResume(resume: ResumeData): string {
  const lines: string[] = [];

  // Name
  if (resume.personalInfo.name) {
    lines.push(resume.personalInfo.name);
    lines.push('');
  }

  // Contact Info
  const contactParts: string[] = [];
  if (resume.personalInfo.email) contactParts.push(resume.personalInfo.email);
  if (resume.personalInfo.phone) contactParts.push(resume.personalInfo.phone);
  if (resume.personalInfo.location) contactParts.push(resume.personalInfo.location);
  
  if (contactParts.length > 0) {
    lines.push(contactParts.join(' | '));
    lines.push('');
  }

  // Links
  const links: string[] = [];
  if (resume.links.github.trim()) links.push(`GitHub: ${resume.links.github}`);
  if (resume.links.linkedin.trim()) links.push(`LinkedIn: ${resume.links.linkedin}`);
  
  if (links.length > 0) {
    lines.push(...links);
    lines.push('');
  }

  // Summary
  if (resume.summary.trim()) {
    lines.push('SUMMARY');
    lines.push('-'.repeat(40));
    lines.push(resume.summary);
    lines.push('');
  }

  // Experience
  const validExperience = resume.experience.filter(e => e.company || e.title);
  if (validExperience.length > 0) {
    lines.push('EXPERIENCE');
    lines.push('-'.repeat(40));
    
    validExperience.forEach(exp => {
      const titleLine = [exp.title, exp.company].filter(Boolean).join(' at ');
      if (titleLine) lines.push(titleLine);
      
      const dateLine = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
      if (dateLine) lines.push(dateLine);
      if (exp.location) lines.push(exp.location);
      
      if (exp.description) {
        lines.push('');
        // Wrap description at 80 chars
        const wrapped = wrapText(exp.description, 80);
        lines.push(wrapped);
      }
      lines.push('');
    });
  }

  // Education
  const validEducation = resume.education.filter(e => e.school);
  if (validEducation.length > 0) {
    lines.push('EDUCATION');
    lines.push('-'.repeat(40));
    
    validEducation.forEach(edu => {
      lines.push(edu.school);
      const degreeLine = [edu.degree, edu.field].filter(Boolean).join(', ');
      if (degreeLine) lines.push(degreeLine);
      
      const dateLine = [edu.startDate, edu.endDate].filter(Boolean).join(' - ');
      if (dateLine) lines.push(dateLine);
      lines.push('');
    });
  }

  // Projects
  const validProjects = resume.projects.filter(p => p.name);
  if (validProjects.length > 0) {
    lines.push('PROJECTS');
    lines.push('-'.repeat(40));
    
    validProjects.forEach(proj => {
      lines.push(proj.name);
      if (proj.techStack.length > 0) {
        lines.push(`Tech: ${proj.techStack.join(', ')}`);
      }
      if (proj.liveUrl.trim()) lines.push(`Live: ${proj.liveUrl}`);
      if (proj.githubUrl.trim()) lines.push(`GitHub: ${proj.githubUrl}`);
      if (proj.description) {
        lines.push('');
        const wrapped = wrapText(proj.description, 80);
        lines.push(wrapped);
      }
      lines.push('');
    });
  }

  // Skills (with defensive checks)
  const technicalSkills = resume.skills?.technical || [];
  const softSkills = resume.skills?.soft || [];
  const toolsSkills = resume.skills?.tools || [];
  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || toolsSkills.length > 0;
  
  if (hasAnySkills) {
    lines.push('SKILLS');
    lines.push('-'.repeat(40));
    
    if (technicalSkills.length > 0) {
      lines.push(`Technical: ${technicalSkills.join(', ')}`);
    }
    if (softSkills.length > 0) {
      lines.push(`Soft Skills: ${softSkills.join(', ')}`);
    }
    if (toolsSkills.length > 0) {
      lines.push(`Tools: ${toolsSkills.join(', ')}`);
    }
  }

  return lines.join('\n');
}

function wrapText(text: string, maxLength: number): string {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + word).length > maxLength) {
      lines.push(currentLine.trim());
      currentLine = word + ' ';
    } else {
      currentLine += word + ' ';
    }
  }
  
  if (currentLine.trim()) {
    lines.push(currentLine.trim());
  }

  return lines.join('\n');
}

export async function copyResumeToClipboard(resume: ResumeData): Promise<boolean> {
  const text = generatePlainTextResume(resume);
  
  try {
    // Try modern Clipboard API first
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    // Fallback for non-secure contexts or when Clipboard API is blocked
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (err) {
      document.body.removeChild(textArea);
      return false;
    }
  } catch {
    return false;
  }
}
