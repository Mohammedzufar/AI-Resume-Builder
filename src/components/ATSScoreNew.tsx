'use client';

import { ATSScoreResult } from '@/lib/atsScoreNew';

interface ATSScoreProps {
  result: ATSScoreResult;
}

export default function ATSScoreNew({ result }: ATSScoreProps) {
  const { score, maxScore, label, color, suggestions } = result;
  const percentage = (score / maxScore) * 100;
  
  // Calculate circle properties
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-5">
      <h3 className="text-sm font-medium text-neutral-900 mb-4">ATS Score</h3>
      
      <div className="flex items-center gap-5">
        {/* Circular Progress */}
        <div className="relative w-[100px] h-[100px]">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>
          {/* Score text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-neutral-900">{score}</span>
            <span className="text-xs text-neutral-400">/{maxScore}</span>
          </div>
        </div>

        {/* Label */}
        <div>
          <p className="text-lg font-medium" style={{ color }}>
            {label}
          </p>
          <p className="text-sm text-neutral-500">
            {score === 100 ? 'Perfect score!' : `${suggestions.length} improvements suggested`}
          </p>
        </div>
      </div>

      {/* Improvement Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-5 pt-4 border-t border-neutral-100">
          <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-3">
            Improvements
          </h4>
          <ul className="space-y-2">
            {suggestions.slice(0, 5).map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="text-neutral-400 mt-0.5">•</span>
                <span className="text-neutral-600">{suggestion}</span>
              </li>
            ))}
            {suggestions.length > 5 && (
              <li className="text-sm text-neutral-400 italic">
                +{suggestions.length - 5} more suggestions...
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Perfect score message */}
      {score === 100 && (
        <div className="mt-5 pt-4 border-t border-neutral-100">
          <p className="text-sm text-green-600 flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" fill="currentColor"/>
            </svg>
            Great job! Your resume is fully optimized.
          </p>
        </div>
      )}
    </div>
  );
}
