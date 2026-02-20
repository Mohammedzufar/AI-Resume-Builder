'use client';

import { useState, useRef } from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onUpdate: (id: string, field: keyof Project, value: string | string[]) => void;
  onRemove: (id: string) => void;
}

export default function ProjectCard({ project, onUpdate, onRemove }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [techInput, setTechInput] = useState('');
  const descriptionLength = project.description.length;
  const maxLength = 200;

  const handleTechKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      if (!project.techStack.includes(techInput.trim())) {
        onUpdate(project.id, 'techStack', [...project.techStack, techInput.trim()]);
      }
      setTechInput('');
    }
  };

  const removeTech = (tech: string) => {
    onUpdate(project.id, 'techStack', project.techStack.filter(t => t !== tech));
  };

  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden">
      {/* Header - Click to toggle */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 bg-neutral-50 hover:bg-neutral-100 transition-colors text-left cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <h3 className="font-medium text-neutral-900">
            {project.name || 'Untitled Project'}
          </h3>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(project.id);
          }}
          className="text-sm text-red-500 hover:text-red-600 px-2 py-1"
        >
          Delete
        </button>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* Project Title */}
          <input
            type="text"
            placeholder="Project Title"
            value={project.name}
            onChange={(e) => onUpdate(project.id, 'name', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
          />

          {/* Description with counter */}
          <div>
            <textarea
              placeholder="Description (max 200 characters)"
              value={project.description}
              onChange={(e) => {
                if (e.target.value.length <= maxLength) {
                  onUpdate(project.id, 'description', e.target.value);
                }
              }}
              rows={3}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors resize-none"
            />
            <p className={`text-xs mt-1 text-right ${descriptionLength >= maxLength ? 'text-red-500' : 'text-neutral-400'}`}>
              {descriptionLength}/{maxLength}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-600">Tech Stack</label>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 text-neutral-700 text-xs rounded-full"
                >
                  {tech}
                  <button
                    onClick={() => removeTech(tech)}
                    className="w-3 h-3 flex items-center justify-center rounded-full hover:bg-neutral-200 text-neutral-500"
                  >
                    <svg width="8" height="8" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5H9M5 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" transform="rotate(45 5 5)"/>
                    </svg>
                  </button>
                </span>
              ))}
            </div>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={handleTechKeyDown}
              placeholder="Add tech and press Enter..."
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors text-sm"
            />
          </div>

          {/* URLs */}
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Live URL (optional)"
              value={project.liveUrl}
              onChange={(e) => onUpdate(project.id, 'liveUrl', e.target.value)}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors text-sm"
            />
            <input
              type="text"
              placeholder="GitHub URL (optional)"
              value={project.githubUrl}
              onChange={(e) => onUpdate(project.id, 'githubUrl', e.target.value)}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
