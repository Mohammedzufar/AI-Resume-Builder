'use client';

import { BuildState } from '@/types';

interface TopBarProps {
  buildState: BuildState;
  stepNumber: number;
  isProofPage?: boolean;
}

export default function TopBar({ buildState, stepNumber, isProofPage = false }: TopBarProps) {
  const getStatusBadge = () => {
    if (isProofPage) {
      const allCompleted = buildState.steps.every((s) => s.completed);
      return allCompleted ? (
        <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
          Ready to Ship
        </span>
      ) : (
        <span className="px-3 py-1 bg-yellow-500 text-white text-sm font-medium rounded-full">
          In Progress
        </span>
      );
    }

    const step = buildState.steps.find((s) => s.step === stepNumber);
    if (step?.completed) {
      return (
        <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
          Completed
        </span>
      );
    }
    if (step?.artifactUploaded) {
      return (
        <span className="px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded-full">
          Artifact Uploaded
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-gray-500 text-white text-sm font-medium rounded-full">
        In Progress
      </span>
    );
  };

  return (
    <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-sm">
          AI
        </div>
        <h1 className="text-lg font-semibold">AI Resume Builder</h1>
      </div>
      
      <div className="text-center">
        <span className="text-slate-300 text-sm">
          {isProofPage ? 'Project 3 — Proof of Completion' : `Project 3 — Step ${stepNumber} of 8`}
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        {getStatusBadge()}
      </div>
    </header>
  );
}
