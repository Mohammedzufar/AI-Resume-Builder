// Common action verbs for resume bullets
const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved', 'created',
  'optimized', 'automated', 'managed', 'spearheaded', 'architected', 'engineered',
  'launched', 'delivered', 'achieved', 'increased', 'reduced', 'streamlined',
  'collaborated', 'mentored', 'trained', 'coordinated', 'executed', 'resolved',
  'enhanced', 'refactored', 'deployed', 'integrated', 'tested', 'maintained',
  'analyzed', 'researched', 'presented', 'documented', 'supported', 'monitored'
];

// Pattern to detect numeric indicators
const NUMBER_PATTERN = /\d+%?|\d+\.\d+|\d+\s*[kx]|\$\d+|\d+\s*(million|thousand|hundred)|\d+x/i;

export interface BulletGuidance {
  hasActionVerb: boolean;
  hasNumbers: boolean;
  suggestions: string[];
}

export function analyzeBullet(text: string): BulletGuidance {
  const trimmedText = text.trim();
  
  if (!trimmedText) {
    return { hasActionVerb: false, hasNumbers: false, suggestions: [] };
  }
  
  // Check for action verb at start (first word)
  const firstWord = trimmedText.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, '');
  const hasActionVerb = ACTION_VERBS.includes(firstWord);
  
  // Check for numbers
  const hasNumbers = NUMBER_PATTERN.test(trimmedText);
  
  const suggestions: string[] = [];
  
  if (!hasActionVerb) {
    suggestions.push('Start with a strong action verb.');
  }
  
  if (!hasNumbers) {
    suggestions.push('Add measurable impact (numbers).');
  }
  
  return {
    hasActionVerb,
    hasNumbers,
    suggestions
  };
}

export function getActionVerbSuggestions(): string {
  return 'Try: Built, Developed, Designed, Implemented, Led, Improved, Created, Optimized, Automated';
}
