'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BuildState, StepStatus } from '@/types';
import { loadState, saveState } from '@/lib/store';
import TopBar from '@/components/TopBar';
import ContextHeader from '@/components/ContextHeader';

const SUBMISSION_STORAGE_KEY = 'rb_final_submission';

interface SubmissionData {
  lovableLink: string;
  githubLink: string;
  deployLink: string;
}

function loadSubmission(): SubmissionData {
  if (typeof window === 'undefined') {
    return { lovableLink: '', githubLink: '', deployLink: '' };
  }
  const stored = localStorage.getItem(SUBMISSION_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { lovableLink: '', githubLink: '', deployLink: '' };
    }
  }
  return { lovableLink: '', githubLink: '', deployLink: '' };
}

function saveSubmission(data: SubmissionData) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(data));
  }
}

function isValidUrl(url: string): boolean {
  if (!url.trim()) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Checklist tests - these would be verified manually
const CHECKLIST_TESTS = [
  'All form sections save to localStorage',
  'Live preview updates in real-time',
  'Template switching preserves data',
  'Color theme persists after refresh',
  'ATS score calculates correctly',
  'Score updates live on edit',
  'Export buttons work (copy/download)',
  'Empty states handled gracefully',
  'Mobile responsive layout works',
  'No console errors on any page',
];

export default function ProofPage() {
  const [buildState, setBuildState] = useState<BuildState>(loadState());
  const [submission, setSubmission] = useState<SubmissionData>(loadSubmission());
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof SubmissionData, string>>>({});

  useEffect(() => {
    setMounted(true);
    setBuildState(loadState());
    setSubmission(loadSubmission());
  }, []);

  const handleInputChange = (field: keyof SubmissionData, value: string) => {
    const newSubmission = { ...submission, [field]: value };
    setSubmission(newSubmission);
    saveSubmission(newSubmission);
    
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateLinks = (): boolean => {
    const newErrors: Partial<Record<keyof SubmissionData, string>> = {};
    
    if (!isValidUrl(submission.lovableLink)) {
      newErrors.lovableLink = 'Please enter a valid URL';
    }
    if (!isValidUrl(submission.githubLink)) {
      newErrors.githubLink = 'Please enter a valid URL';
    }
    if (!isValidUrl(submission.deployLink)) {
      newErrors.deployLink = 'Please enter a valid URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopySubmission = () => {
    if (!validateLinks()) return;

    const submissionText = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

    navigator.clipboard.writeText(submissionText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Shipped status logic
  const allStepsCompleted = buildState.steps.every((s) => s.completed);
  const allLinksValid = isValidUrl(submission.lovableLink) && 
                        isValidUrl(submission.githubLink) && 
                        isValidUrl(submission.deployLink);
  const isShipped = allStepsCompleted && allLinksValid;

  const completedStepsCount = buildState.steps.filter((s) => s.completed).length;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <TopBar buildState={buildState} stepNumber={9} isProofPage />
      <ContextHeader buildState={buildState} currentStep={9} isProofPage />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            {/* Header */}
            <div className="bg-neutral-900 px-8 py-6 text-white">
              <h1 className="text-2xl font-medium mb-1">Proof of Completion</h1>
              <p className="text-neutral-400 text-sm">
                AI Resume Builder — Project 3 Final Submission
              </p>
            </div>

            <div className="p-8 space-y-8">
              {/* Step Completion Overview */}
              <section>
                <h2 className="text-lg font-medium text-neutral-900 mb-4">
                  Step Completion Overview
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {buildState.steps.map((step) => (
                    <div
                      key={step.step}
                      className={`
                        p-3 rounded-lg border transition-all
                        ${step.completed
                          ? 'bg-neutral-50 border-neutral-900'
                          : 'bg-white border-neutral-200'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`
                          w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium
                          ${step.completed
                            ? 'bg-neutral-900 text-white'
                            : 'bg-neutral-200 text-neutral-600'
                          }
                        `}>
                          {step.completed ? (
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          ) : step.step}
                        </span>
                        <span className="text-sm font-medium text-neutral-700">
                          Step {step.step}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500">
                        {step.completed ? 'Completed' : 'Pending'}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Overall Progress */}
              <section className="bg-neutral-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-neutral-700">Overall Progress</span>
                  <span className="text-2xl font-bold text-neutral-900">
                    {completedStepsCount}/8
                  </span>
                </div>
                <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-neutral-900 transition-all duration-500"
                    style={{ width: `${(completedStepsCount / 8) * 100}%` }}
                  />
                </div>
                {isShipped && (
                  <div className="mt-6 p-4 bg-neutral-900 text-white rounded-lg">
                    <p className="font-medium">Project 3 Shipped Successfully.</p>
                  </div>
                )}
              </section>

              {/* Status Badge */}
              <section className="flex items-center justify-between py-4 border-y border-neutral-200">
                <div>
                  <h2 className="text-lg font-medium text-neutral-900">Project Status</h2>
                  <p className="text-sm text-neutral-500">
                    {completedStepsCount}/8 steps completed
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  isShipped 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {isShipped ? 'Shipped' : 'In Progress'}
                </div>
              </section>

              {/* Artifact Collection */}
              <section>
                <h2 className="text-lg font-medium text-neutral-900 mb-4">
                  Artifact Collection
                </h2>
                <p className="text-sm text-neutral-500 mb-4">
                  All three links are required to mark the project as shipped.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Lovable Project Link
                    </label>
                    <input
                      type="url"
                      value={submission.lovableLink}
                      onChange={(e) => handleInputChange('lovableLink', e.target.value)}
                      onBlur={() => validateLinks()}
                      placeholder="https://lovable.dev/projects/..."
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-neutral-900 transition-colors ${
                        errors.lovableLink ? 'border-red-300' : 'border-neutral-200'
                      }`}
                    />
                    {errors.lovableLink && (
                      <p className="mt-1 text-sm text-red-500">{errors.lovableLink}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      GitHub Repository Link
                    </label>
                    <input
                      type="url"
                      value={submission.githubLink}
                      onChange={(e) => handleInputChange('githubLink', e.target.value)}
                      onBlur={() => validateLinks()}
                      placeholder="https://github.com/..."
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-neutral-900 transition-colors ${
                        errors.githubLink ? 'border-red-300' : 'border-neutral-200'
                      }`}
                    />
                    {errors.githubLink && (
                      <p className="mt-1 text-sm text-red-500">{errors.githubLink}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Deployed URL
                    </label>
                    <input
                      type="url"
                      value={submission.deployLink}
                      onChange={(e) => handleInputChange('deployLink', e.target.value)}
                      onBlur={() => validateLinks()}
                      placeholder="https://..."
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-neutral-900 transition-colors ${
                        errors.deployLink ? 'border-red-300' : 'border-neutral-200'
                      }`}
                    />
                    {errors.deployLink && (
                      <p className="mt-1 text-sm text-red-500">{errors.deployLink}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Checklist Tests */}
              <section>
                <h2 className="text-lg font-medium text-neutral-900 mb-4">
                  Test Checklist
                </h2>
                <p className="text-sm text-neutral-500 mb-4">
                  All 10 tests must pass before shipping.
                </p>
                <div className="space-y-2">
                  {CHECKLIST_TESTS.map((test, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg">
                      <div className="w-5 h-5 rounded border border-neutral-300 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-neutral-700">{test}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Copy Submission Button */}
              <section className="pt-4 border-t border-neutral-200">
                <button
                  onClick={handleCopySubmission}
                  disabled={!isShipped}
                  className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    isShipped
                      ? 'bg-neutral-900 text-white hover:bg-neutral-700'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  {copied ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8L7 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="2" y="2" width="9" height="9" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M5 7H12C13.1046 7 14 7.89543 14 9V12C14 13.1046 13.1046 14 12 14H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      Copy Final Submission
                    </>
                  )}
                </button>
                {!isShipped && (
                  <p className="text-center text-sm text-neutral-500 mt-3">
                    Complete all steps and provide valid links to enable submission.
                  </p>
                )}
              </section>
            </div>
          </div>

          {/* Back to Steps */}
          <div className="mt-6 text-center">
            <Link
              href="/rb/08-ship"
              className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Back to Step 8</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
