'use client';

import { BuildState, StepStatus } from '@/types';

const STORAGE_KEY = 'ai-resume-builder-state';

export const initialSteps: StepStatus[] = [
  { step: 1, completed: false, artifactUploaded: false },
  { step: 2, completed: false, artifactUploaded: false },
  { step: 3, completed: false, artifactUploaded: false },
  { step: 4, completed: false, artifactUploaded: false },
  { step: 5, completed: false, artifactUploaded: false },
  { step: 6, completed: false, artifactUploaded: false },
  { step: 7, completed: false, artifactUploaded: false },
  { step: 8, completed: false, artifactUploaded: false },
];

export function getInitialState(): BuildState {
  return {
    steps: initialSteps,
    currentStep: 1,
    lovableLink: '',
    githubLink: '',
    deployLink: '',
  };
}

export function loadState(): BuildState {
  if (typeof window === 'undefined') {
    return getInitialState();
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return getInitialState();
    }
  }
  return getInitialState();
}

export function saveState(state: BuildState): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function updateStepArtifact(
  state: BuildState,
  stepNumber: number,
  artifactUrl: string
): BuildState {
  const newState = {
    ...state,
    steps: state.steps.map((s) =>
      s.step === stepNumber
        ? { ...s, artifactUploaded: true, artifactUrl }
        : s
    ),
  };
  saveState(newState);
  return newState;
}

export function markStepComplete(
  state: BuildState,
  stepNumber: number
): BuildState {
  const newState = {
    ...state,
    steps: state.steps.map((s) =>
      s.step === stepNumber ? { ...s, completed: true } : s
    ),
    currentStep: Math.min(stepNumber + 1, 9),
  };
  saveState(newState);
  return newState;
}

export function canAccessStep(state: BuildState, stepNumber: number): boolean {
  if (stepNumber === 1) return true;
  if (stepNumber === 9) {
    // Proof page - require all 8 steps completed
    return state.steps.every((s) => s.completed);
  }
  // Must have completed previous step and uploaded artifact
  const prevStep = state.steps.find((s) => s.step === stepNumber - 1);
  return prevStep?.completed === true;
}

export function canProceedToNext(state: BuildState, currentStep: number): boolean {
  const step = state.steps.find((s) => s.step === currentStep);
  return step?.artifactUploaded === true;
}
