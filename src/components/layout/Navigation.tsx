'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export interface NavItem {
  label: string;
  href?: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

export const navigationItems: NavItem[] = [
  {
    label: 'Chi Siamo',
    href: '/chi-siamo',
  },
  {
    label: 'Incentivi',
    children: [
      { label: 'Incentivi Aperti', href: '/incentivi?stato=aperti', description: 'Bandi e incentivi attualmente disponibili' },
      { label: 'Archivio Incentivi', href: '/incentivi?stato=chiusi', description: 'Bandi e incentivi conclusi' },
    ],
  },
  {
    label: 'Progetti',
    children: [
      { label: 'Progetti in Corso', href: '/progetti?stato=aperti', description: 'Progetti attualmente attivi' },
      { label: 'Progetti Conclusi', href: '/progetti?stato=chiusi', description: 'Archivio progetti completati' },
    ],
  },
  {
    label: 'News',
    href: '/news',
  },
  {
    label: 'Eventi',
    href: '/eventi',
  },
  {
    label: 'Società Trasparente',
    href: '/societa-trasparente',
  },
  {
    label: 'Contatti',
    href: '/contatti',
  },
];

export function Navigation() {
  return (
    <>
      {navigationItems.map((item) => (
        <NavItemComponent key={item.label} item={item} />
      ))}
    </>
  );
}

function NavItemComponent({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href || '#'}
        className="px-4 py-2 text-[#54595F] hover:text-[#4274BE] font-medium transition-colors rounded-md hover:bg-[#6EC1E4]/10"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className="flex items-center gap-1 px-4 py-2 text-[#54595F] hover:text-[#4274BE] font-medium transition-colors rounded-md hover:bg-[#6EC1E4]/10"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 pt-2 z-50"
          role="menu"
        >
          <div className="bg-white rounded-lg shadow-lg border border-border min-w-[280px] py-2">
            {item.children.map((child) => (
              <Link
                key={child.label}
                href={child.href}
                className="block px-4 py-3 hover:bg-[#6EC1E4]/10 transition-colors"
                role="menuitem"
              >
                <span className="block font-medium text-[#54595F] group-hover:text-[#4274BE]">
                  {child.label}
                </span>
                {child.description && (
                  <span className="block text-sm text-[#7A7A7A] mt-0.5">
                    {child.description}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

