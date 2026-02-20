'use client';

import { useState, useEffect } from 'react';
import { BuildState } from '@/types';
import { loadState } from '@/lib/store';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';
import { getStepContent } from '@/lib/stepContent';

interface StepLayoutProps {
  stepNumber: number;
  children?: React.ReactNode;
}

export default function StepLayout({ stepNumber, children }: StepLayoutProps) {
  const [buildState, setBuildState] = useState<BuildState>(loadState());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setBuildState(loadState());
  }, []);

  const stepContent = getStepContent(stepNumber);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <TopBar buildState={buildState} stepNumber={stepNumber} />
      <ContextHeader buildState={buildState} currentStep={stepNumber} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Main Workspace - 70% */}
        <main className="flex-1 bg-white overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-3">
                {stepContent.title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {stepContent.description}
              </p>
            </div>
            
            {children || (
              <div className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  📝
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">
                  Step {stepNumber} Content
                </h3>
                <p className="text-slate-500 max-w-md mx-auto">
                  Use the Build Panel on the right to generate this step in Lovable. 
                  Upload your artifact when complete.
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Build Panel - 30% */}
        <BuildPanel
          buildState={buildState}
          stepNumber={stepNumber}
          promptText={stepContent.promptText}
          onStateChange={setBuildState}
        />
      </div>

      <ProofFooter buildState={buildState} currentStep={stepNumber} />
    </div>
  );
}
