'use client';

import { ColorTheme, COLOR_THEMES } from '@/types';

interface ColorThemePickerProps {
  currentColor: ColorTheme;
  onColorChange: (color: ColorTheme) => void;
}

const colors: { id: ColorTheme; name: string }[] = [
  { id: 'teal', name: 'Teal' },
  { id: 'navy', name: 'Navy' },
  { id: 'burgundy', name: 'Burgundy' },
  { id: 'forest', name: 'Forest' },
  { id: 'charcoal', name: 'Charcoal' },
];

export default function ColorThemePicker({ currentColor, onColorChange }: ColorThemePickerProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-neutral-700">Color Theme</h3>
      <div className="flex items-center gap-3">
        {colors.map((color) => {
          const isActive = currentColor === color.id;
          const hslColor = COLOR_THEMES[color.id];
          
          return (
            <button
              key={color.id}
              onClick={() => onColorChange(color.id)}
              className={`group relative flex flex-col items-center gap-1.5 transition-all`}
              title={color.name}
            >
              {/* Color circle */}
              <div
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  isActive
                    ? 'border-neutral-900 scale-110'
                    : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: hslColor }}
              >
                {/* Checkmark for active color */}
                {isActive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3 8L7 12L13 4"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
                      />
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Label */}
              <span className={`text-[10px] ${isActive ? 'text-neutral-900 font-medium' : 'text-neutral-500'}`}>
                {color.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
