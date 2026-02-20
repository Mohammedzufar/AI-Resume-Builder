'use client';

import Link from 'next/link';
import { BuildState } from '@/types';
import { canProceedToNext } from '@/lib/store';

interface ProofFooterProps {
  buildState: BuildState;
  currentStep: number;
}

export default function ProofFooter({ buildState, currentStep }: ProofFooterProps) {
  const canGoNext = canProceedToNext(buildState, currentStep);
  const isLastStep = currentStep === 8;
  const allCompleted = buildState.steps.every((s) => s.completed);

  const getNextLink = () => {
    if (isLastStep) return allCompleted ? '/rb/proof' : '#';
    const steps = [
      '/rb/01-problem',
      '/rb/02-market',
      '/rb/03-architecture',
      '/rb/04-hld',
      '/rb/05-lld',
      '/rb/06-build',
      '/rb/07-test',
      '/rb/08-ship',
    ];
    return steps[currentStep] || '/rb/proof';
  };

  const getPrevLink = () => {
    const steps = [
      '/rb/01-problem',
      '/rb/02-market',
      '/rb/03-architecture',
      '/rb/04-hld',
      '/rb/05-lld',
      '/rb/06-build',
      '/rb/07-test',
      '/rb/08-ship',
    ];
    return steps[currentStep - 2] || '/';
  };

  return (
    <footer className="bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between">
      <Link
        href={getPrevLink()}
        className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <span>←</span>
        <span className="text-sm font-medium">Previous</span>
      </Link>

      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-500">
          Step {currentStep} of 8
        </span>
        <div className="flex gap-1">
          {buildState.steps.map((s) => (
            <div
              key={s.step}
              className={`
                w-2 h-2 rounded-full
                ${s.completed ? 'bg-green-500' : s.artifactUploaded ? 'bg-blue-400' : 'bg-slate-200'}
              `}
            />
          ))}
        </div>
      </div>

      <Link
        href={canGoNext ? getNextLink() : '#'}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
          ${canGoNext
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }
        `}
      >
        <span className="text-sm font-medium">
          {isLastStep ? 'View Proof' : 'Next'}
        </span>
        <span>→</span>
      </Link>
    </footer>
  );
}
