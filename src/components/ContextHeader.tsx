'use client';

import Link from 'next/link';
import { BuildState } from '@/types';
import { canAccessStep } from '@/lib/store';

interface ContextHeaderProps {
  buildState: BuildState;
  currentStep: number;
  isProofPage?: boolean;
}

export default function ContextHeader({ buildState, currentStep, isProofPage = false }: ContextHeaderProps) {
  const steps = [
    { num: 1, label: 'Problem', path: '/rb/01-problem' },
    { num: 2, label: 'Market', path: '/rb/02-market' },
    { num: 3, label: 'Architecture', path: '/rb/03-architecture' },
    { num: 4, label: 'HLD', path: '/rb/04-hld' },
    { num: 5, label: 'LLD', path: '/rb/05-lld' },
    { num: 6, label: 'Build', path: '/rb/06-build' },
    { num: 7, label: 'Test', path: '/rb/07-test' },
    { num: 8, label: 'Ship', path: '/rb/08-ship' },
  ];

  return (
    <div className="bg-slate-800 border-b border-slate-700">
      <div className="flex items-center px-4 py-3 gap-1 overflow-x-auto">
        {steps.map((step) => {
          const isAccessible = canAccessStep(buildState, step.num);
          const isActive = currentStep === step.num;
          const isCompleted = buildState.steps.find((s) => s.step === step.num)?.completed;
          const hasArtifact = buildState.steps.find((s) => s.step === step.num)?.artifactUploaded;

          return (
            <Link
              key={step.num}
              href={isAccessible ? step.path : '#'}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all
                ${isActive 
                  ? 'bg-blue-600 text-white' 
                  : isCompleted
                    ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                    : hasArtifact
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                      : isAccessible
                        ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }
              `}
            >
              <span className={`
                w-5 h-5 rounded-full flex items-center justify-center text-xs
                ${isActive ? 'bg-white text-blue-600' : 'bg-slate-600 text-slate-300'}
              `}>
                {isCompleted ? '✓' : step.num}
              </span>
              <span>{step.label}</span>
              {hasArtifact && !isCompleted && (
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              )}
            </Link>
          );
        })}
        
        <Link
          href="/rb/proof"
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ml-2
            ${isProofPage 
              ? 'bg-purple-600 text-white' 
              : buildState.steps.every((s) => s.completed)
                ? 'bg-purple-600/20 text-purple-400 border border-purple-600/30 hover:bg-purple-600/30'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }
          `}
        >
          <span className="w-5 h-5 rounded-full bg-slate-600 text-slate-300 flex items-center justify-center text-xs">
            ✓
          </span>
          <span>Proof</span>
        </Link>
      </div>
    </div>
  );
}
