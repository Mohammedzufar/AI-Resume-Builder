'use client';

import { ResumeTemplate } from '@/types';

interface TemplatePickerProps {
  currentTemplate: ResumeTemplate;
  onTemplateChange: (template: ResumeTemplate) => void;
}

const templates: { id: ResumeTemplate; name: string; description: string }[] = [
  { id: 'classic', name: 'Classic', description: 'Traditional single-column' },
  { id: 'modern', name: 'Modern', description: 'Two-column with sidebar' },
  { id: 'minimal', name: 'Minimal', description: 'Clean, no borders' },
];

// Visual thumbnail component for each template
function TemplateThumbnail({ template }: { template: ResumeTemplate }) {
  switch (template) {
    case 'classic':
      return (
        <svg viewBox="0 0 120 160" className="w-full h-full">
          {/* Header */}
          <rect x="10" y="10" width="100" height="20" fill="currentColor" opacity="0.2" />
          <line x1="10" y1="35" x2="110" y2="35" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          {/* Sections */}
          <rect x="10" y="45" width="100" height="8" fill="currentColor" opacity="0.15" />
          <rect x="10" y="58" width="100" height="4" fill="currentColor" opacity="0.1" />
          <rect x="10" y="66" width="100" height="4" fill="currentColor" opacity="0.1" />
          <line x1="10" y1="75" x2="110" y2="75" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
          <rect x="10" y="82" width="100" height="8" fill="currentColor" opacity="0.15" />
          <rect x="10" y="95" width="100" height="4" fill="currentColor" opacity="0.1" />
        </svg>
      );
    case 'modern':
      return (
        <svg viewBox="0 0 120 160" className="w-full h-full">
          {/* Left sidebar */}
          <rect x="5" y="5" width="35" height="150" fill="currentColor" opacity="0.25" />
          {/* Sidebar content */}
          <rect x="10" y="15" width="25" height="8" fill="currentColor" opacity="0.3" />
          <rect x="10" y="30" width="25" height="3" fill="currentColor" opacity="0.2" />
          <rect x="10" y="36" width="25" height="3" fill="currentColor" opacity="0.2" />
          <rect x="10" y="42" width="25" height="3" fill="currentColor" opacity="0.2" />
          {/* Main content */}
          <rect x="48" y="15" width="67" height="10" fill="currentColor" opacity="0.2" />
          <rect x="48" y="30" width="67" height="4" fill="currentColor" opacity="0.1" />
          <rect x="48" y="38" width="67" height="4" fill="currentColor" opacity="0.1" />
          <rect x="48" y="50" width="67" height="8" fill="currentColor" opacity="0.15" />
          <rect x="48" y="63" width="67" height="4" fill="currentColor" opacity="0.1" />
        </svg>
      );
    case 'minimal':
      return (
        <svg viewBox="0 0 120 160" className="w-full h-full">
          {/* Clean header */}
          <rect x="15" y="20" width="90" height="12" fill="currentColor" opacity="0.2" />
          <rect x="15" y="38" width="60" height="3" fill="currentColor" opacity="0.15" />
          {/* Sections with whitespace */}
          <rect x="15" y="60" width="90" height="6" fill="currentColor" opacity="0.12" />
          <rect x="15" y="72" width="90" height="3" fill="currentColor" opacity="0.08" />
          <rect x="15" y="80" width="90" height="3" fill="currentColor" opacity="0.08" />
          <rect x="15" y="100" width="90" height="6" fill="currentColor" opacity="0.12" />
          <rect x="15" y="112" width="90" height="3" fill="currentColor" opacity="0.08" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TemplatePicker({ currentTemplate, onTemplateChange }: TemplatePickerProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-neutral-700">Template</h3>
      <div className="flex gap-3">
        {templates.map((template) => {
          const isActive = currentTemplate === template.id;
          return (
            <button
              key={template.id}
              onClick={() => onTemplateChange(template.id)}
              className={`relative w-[120px] flex flex-col items-center gap-2 p-2 rounded-lg border-2 transition-all ${
                isActive
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-neutral-200 hover:border-neutral-300 bg-white'
              }`}
            >
              {/* Checkmark for active template */}
              {isActive && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
              
              {/* Thumbnail */}
              <div className={`w-full h-[100px] rounded ${isActive ? 'text-blue-600' : 'text-neutral-400'}`}>
                <TemplateThumbnail template={template.id} />
              </div>
              
              {/* Label */}
              <div className="text-center">
                <p className={`text-xs font-medium ${isActive ? 'text-blue-700' : 'text-neutral-600'}`}>
                  {template.name}
                </p>
                <p className="text-[10px] text-neutral-400">{template.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
