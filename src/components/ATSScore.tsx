'use client';

import { ATSScoreResult, getScoreLabel } from '@/lib/atsScore';

interface ATSScoreProps {
  result: ATSScoreResult;
}

export default function ATSScore({ result }: ATSScoreProps) {
  const { score, suggestions } = result;
  const label = getScoreLabel(score);
  
  // Determine color based on score
  const getBarColor = () => {
    if (score >= 80) return 'bg-neutral-900';
    if (score >= 60) return 'bg-neutral-700';
    if (score >= 40) return 'bg-neutral-500';
    return 'bg-neutral-400';
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">
            ATS Readiness Score
          </h3>
          <p className="text-2xl font-medium text-neutral-900 mt-1">
            {score}/100
            <span className="text-sm font-normal text-neutral-500 ml-2">
              {label}
            </span>
          </p>
        </div>
        <div className="w-16 h-16 rounded-full border-4 border-neutral-100 flex items-center justify-center">
          <span className="text-lg font-medium text-neutral-900">{score}</span>
        </div>
      </div>

      {/* Score Meter */}
      <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full ${getBarColor()} transition-all duration-500 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-100">
          <h4 className="text-sm font-medium text-neutral-700 mb-2">
            Suggestions
          </h4>
          <ul className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="text-sm text-neutral-500 flex items-start gap-2"
              >
                <span className="text-neutral-400 mt-0.5">•</span>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {suggestions.length === 0 && score === 100 && (
        <div className="mt-4 pt-4 border-t border-neutral-100">
          <p className="text-sm text-neutral-500">
            Excellent! Your resume is fully optimized for ATS systems.
          </p>
        </div>
      )}
    </div>
  );
}
