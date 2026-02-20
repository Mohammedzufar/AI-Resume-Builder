'use client';

import { useState, useEffect } from 'react';
import { ResumeData, ResumeTemplate, sampleResumeData } from '@/types';
import { loadResumeData, loadTemplate } from '@/lib/storage';
import { saveTemplate } from '@/lib/storage';
import { copyResumeToClipboard } from '@/lib/export';
import { validateResume, getValidationMessage } from '@/lib/validation';
import ResumePreview from '@/components/ResumePreview';
import TemplateTabs from '@/components/TemplateTabs';

export default function PreviewPage() {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [template, setTemplate] = useState<ResumeTemplate>('classic');
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const savedData = loadResumeData();
    const savedTemplate = loadTemplate();
    
    // Use saved data if it has content, otherwise use sample data
    const hasContent = savedData.personalInfo.name || 
                       savedData.experience.length > 0 || 
                       savedData.projects.length > 0;
    
    setResume(hasContent ? savedData : sampleResumeData);
    setTemplate(savedTemplate);
  }, []);

  const handleTemplateChange = (newTemplate: ResumeTemplate) => {
    setTemplate(newTemplate);
    saveTemplate(newTemplate);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = async () => {
    if (!resume) return;
    const success = await copyResumeToClipboard(resume);
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  // Validation check
  const validationMessage = resume ? getValidationMessage(validateResume(resume)) : null;

  if (!resume) {
    return (
      <main className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-neutral-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-neutral-100">
      <div className="max-w-4xl mx-auto p-8">
        {/* Validation Warning */}
        {validationMessage && (
          <div className="validation-warning mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-700">
              <span className="font-medium">Note:</span> {validationMessage}
            </p>
          </div>
        )}

        {/* Preview Header */}
        <div className="flex items-center justify-between mb-6 no-print">
          <h1 className="text-2xl font-medium text-neutral-900">Preview</h1>
          <div className="flex items-center gap-3">
            <TemplateTabs 
              currentTemplate={template} 
              onTemplateChange={handleTemplateChange} 
            />
          </div>
        </div>

        {/* Export Buttons */}
        <div className="export-buttons flex gap-3 mb-6 no-print">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm font-medium"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 8V2H12V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 12H2V8H14V12H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14H4V10H12V14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Print / Save as PDF
          </button>
          <button
            onClick={handleCopyText}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors text-sm font-medium ${
              copySuccess 
                ? 'bg-green-50 border-green-300 text-green-700' 
                : 'border-neutral-200 hover:border-neutral-900 bg-white'
            }`}
          >
            {copySuccess ? (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L7 12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4V2H12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 14H6C4.89543 14 4 13.1046 4 12V6C4 4.89543 4.89543 4 6 4H10C11.1046 4 12 4.89543 12 6V12C12 13.1046 11.1046 14 10 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Copy Resume as Text
              </>
            )}
          </button>
        </div>

        {/* Resume Display */}
        <ResumePreview resume={resume} template={template} />

        <div className="mt-8 text-center text-sm text-neutral-500 no-print">
          This is a preview. Go to Builder to edit your resume.
        </div>
      </div>
    </main>
  );
}
