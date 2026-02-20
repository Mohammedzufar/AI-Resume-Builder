'use client';

import { ResumeTemplate } from '@/types';

interface TemplateTabsProps {
  currentTemplate: ResumeTemplate;
  onTemplateChange: (template: ResumeTemplate) => void;
}

export default function TemplateTabs({ currentTemplate, onTemplateChange }: TemplateTabsProps) {
  const templates: { id: ResumeTemplate; label: string }[] = [
    { id: 'classic', label: 'Classic' },
    { id: 'modern', label: 'Modern' },
    { id: 'minimal', label: 'Minimal' },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => onTemplateChange(template.id)}
          className={`
            px-4 py-2 text-sm font-medium rounded-md transition-colors
            ${currentTemplate === template.id
              ? 'bg-white text-neutral-900 shadow-sm'
              : 'text-neutral-500 hover:text-neutral-700'
            }
          `}
        >
          {template.label}
        </button>
      ))}
    </div>
  );
}
