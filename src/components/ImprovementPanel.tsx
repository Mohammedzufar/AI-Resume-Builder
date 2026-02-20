'use client';

import { ResumeData } from '@/types';

interface ImprovementPanelProps {
  resume: ResumeData;
}

export default function ImprovementPanel({ resume }: ImprovementPanelProps) {
  const suggestions: { text: string; priority: number }[] = [];

  // Check for projects
  if (resume.projects.length < 2) {
    suggestions.push({
      text: 'Add at least 2 projects to showcase your work.',
      priority: 1
    });
  }

  // Check for measurable impact (numbers in experience/project descriptions)
  const hasNumbers = [...resume.experience, ...resume.projects].some(item => {
    const text = item.description;
    return /\d+%?|\d+\.\d+|\d+\s*[kx]|\$\d+/i.test(text);
  });
  
  if (!hasNumbers) {
    suggestions.push({
      text: 'Add measurable impact with numbers (%, X, k, etc.) in your bullets.',
      priority: 2
    });
  }

  // Check summary length
  const summaryWords = resume.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
  if (summaryWords < 40) {
    suggestions.push({
      text: 'Expand your summary to 40-120 words for better impact.',
      priority: 3
    });
  }

  // Check skills count (with defensive checks)
  const technicalSkills = resume.skills?.technical || [];
  const softSkills = resume.skills?.soft || [];
  const toolsSkills = resume.skills?.tools || [];
  const totalSkills = technicalSkills.length + softSkills.length + toolsSkills.length;
  if (totalSkills < 8) {
    suggestions.push({
      text: `Add more skills (target 8+, currently ${totalSkills}).`,
      priority: 4
    });
  }

  // Check for experience
  if (resume.experience.length === 0) {
    suggestions.push({
      text: 'Add work experience or internship/project work.',
      priority: 5
    });
  }

  // Get top 3 suggestions by priority
  const topSuggestions = suggestions
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 3);

  if (topSuggestions.length === 0) {
    return (
      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5">
        <h3 className="text-sm font-medium text-neutral-900 mb-2">Top 3 Improvements</h3>
        <p className="text-sm text-neutral-500">
          Great job! Your resume looks comprehensive. Keep it updated.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5">
      <h3 className="text-sm font-medium text-neutral-900 mb-3">Top 3 Improvements</h3>
      <ul className="space-y-3">
        {topSuggestions.map((suggestion, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-200 text-neutral-600 text-xs flex items-center justify-center font-medium">
              {index + 1}
            </span>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {suggestion.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
