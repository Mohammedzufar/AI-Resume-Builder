'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/builder', label: 'Builder' },
    { href: '/preview', label: 'Preview' },
    { href: '/proof', label: 'Proof' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-medium tracking-tight text-neutral-900">
          AI Resume Builder
        </Link>
        
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors
                ${pathname === item.href
                  ? 'text-neutral-900 bg-neutral-200'
                  : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
                }
              `}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
