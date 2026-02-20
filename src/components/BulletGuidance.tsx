'use client';

import { analyzeBullet } from '@/lib/bulletGuidance';

interface BulletGuidanceProps {
  text: string;
}

export default function BulletGuidance({ text }: BulletGuidanceProps) {
  const guidance = analyzeBullet(text);
  
  if (guidance.suggestions.length === 0) {
    return null;
  }

  return (
    <div className="mt-2 space-y-1">
      {guidance.suggestions.map((suggestion, index) => (
        <p key={index} className="text-xs text-amber-600 flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-amber-500"></span>
          {suggestion}
        </p>
      ))}
    </div>
  );
}
