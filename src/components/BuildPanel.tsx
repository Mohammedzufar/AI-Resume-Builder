'use client';

import { useState } from 'react';
import { BuildState } from '@/types';
import { updateStepArtifact, markStepComplete, canProceedToNext } from '@/lib/store';

interface BuildPanelProps {
  buildState: BuildState;
  stepNumber: number;
  promptText: string;
  onStateChange: (newState: BuildState) => void;
}

export default function BuildPanel({ buildState, stepNumber, promptText, onStateChange }: BuildPanelProps) {
  const [artifactUrl, setArtifactUrl] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [copied, setCopied] = useState(false);

  const step = buildState.steps.find((s) => s.step === stepNumber);
  const canProceed = canProceedToNext(buildState, stepNumber);

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleArtifactSubmit = () => {
    if (artifactUrl.trim()) {
      const newState = updateStepArtifact(buildState, stepNumber, artifactUrl.trim());
      onStateChange(newState);
      setShowUpload(false);
      setArtifactUrl('');
    }
  };

  const handleMarkComplete = () => {
    const newState = markStepComplete(buildState, stepNumber);
    onStateChange(newState);
  };

  return (
    <div className="w-full lg:w-[30%] bg-slate-50 border-l border-slate-200 flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 bg-white">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-600 text-white rounded flex items-center justify-center text-xs">🚀</span>
          Build Panel
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Copy Prompt Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Copy This Into Lovable
          </label>
          <div className="relative">
            <textarea
              readOnly
              value={promptText}
              className="w-full h-48 p-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg resize-none font-mono"
            />
            <button
              onClick={handleCopyPrompt}
              className="absolute top-2 right-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Build in Lovable Button */}
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium rounded-lg transition-all shadow-md"
        >
          <span>⚡</span>
          Build in Lovable
          <span>→</span>
        </a>

        {/* Artifact Upload Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-slate-700">
              Step Artifact
            </label>
            {step?.artifactUploaded && (
              <span className="text-xs text-green-600 font-medium">✓ Uploaded</span>
            )}
          </div>

          {!showUpload && !step?.artifactUploaded && (
            <button
              onClick={() => setShowUpload(true)}
              className="w-full py-2.5 border-2 border-dashed border-slate-300 hover:border-blue-500 text-slate-500 hover:text-blue-600 rounded-lg transition-colors text-sm"
            >
              + Add Screenshot / Link
            </button>
          )}

          {(showUpload || step?.artifactUploaded) && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Paste image URL or screenshot link..."
                value={step?.artifactUrl || artifactUrl}
                onChange={(e) => setArtifactUrl(e.target.value)}
                disabled={step?.artifactUploaded}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100"
              />
              {!step?.artifactUploaded && (
                <div className="flex gap-2">
                  <button
                    onClick={handleArtifactSubmit}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Upload
                  </button>
                  <button
                    onClick={() => setShowUpload(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Status Actions */}
        <div className="flex gap-2">
          <button
            disabled={!canProceed || step?.completed}
            onClick={handleMarkComplete}
            className={`
              flex-1 py-2.5 rounded-lg font-medium text-sm transition-all
              ${canProceed && !step?.completed
                ? 'bg-green-600 hover:bg-green-700 text-white shadow-md'
                : step?.completed
                  ? 'bg-green-100 text-green-700 cursor-default'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }
            `}
          >
            {step?.completed ? '✓ Completed' : 'It Worked'}
          </button>
          
          {!step?.completed && (
            <button
              disabled={!canProceed}
              className={`
                px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                ${canProceed
                  ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }
              `}
            >
              Error
            </button>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="bg-slate-100 rounded-lg p-3">
          <div className="flex justify-between text-xs text-slate-600 mb-2">
            <span>Project Progress</span>
            <span>{buildState.steps.filter((s) => s.completed).length}/8 steps</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
              style={{ width: `${(buildState.steps.filter((s) => s.completed).length / 8) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
