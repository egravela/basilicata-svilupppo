'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, X, Accessibility } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Navigation, navigationItems } from './Navigation';
import { SearchDialog } from './SearchDialog';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Vai al contenuto principale
      </a>

      {/* Top Bar - Accessibility Link */}
      <div className="bg-[#003E58] text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center h-8">
            <Link
              href="/accessibilita"
              className="flex items-center gap-1.5 text-sm hover:text-[#6EC1E4] transition-colors"
            >
              <span className="uppercase tracking-wide font-medium">Accessibilità</span>
              <Accessibility className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <Image
                src="/logo.png"
                alt="Sviluppo Basilicata"
                width={180}
                height={60}
                className="h-14"
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Navigazione principale"
            >
              <Navigation />
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                aria-label="Apri ricerca"
                className="text-[#54595F] hover:text-[#4274BE] hover:bg-[#6EC1E4]/10"
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Mobile Menu Button */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden text-[#54595F] hover:text-[#4274BE] hover:bg-[#6EC1E4]/10"
                    aria-label="Apri menu"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
                  <SheetTitle className="sr-only">Menu di navigazione</SheetTitle>
                  <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                      <Image
                        src="/logo.png"
                        alt="Sviluppo Basilicata"
                        width={140}
                        height={45}
                        className="h-10"
                        style={{ width: 'auto', height: 'auto' }}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Chiudi menu"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* Mobile Menu Items */}
                    <nav className="flex-1 overflow-y-auto p-4" aria-label="Menu mobile">
                      <ul className="space-y-1">
                        {navigationItems.map((item) => (
                          <li key={item.label}>
                            {item.children ? (
                              <MobileMenuSection
                                item={item}
                                onItemClick={() => setMobileMenuOpen(false)}
                              />
                            ) : (
                              <Link
                                href={item.href || '#'}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-3 px-4 text-[#54595F] hover:text-[#4274BE] hover:bg-[#6EC1E4]/10 rounded-lg font-medium transition-colors"
                              >
                                {item.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}

interface MobileMenuSectionProps {
  item: (typeof navigationItems)[0];
  onItemClick: () => void;
}

function MobileMenuSection({ item, onItemClick }: MobileMenuSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-3 px-4 text-[#54595F] hover:text-[#4274BE] hover:bg-[#6EC1E4]/10 rounded-lg font-medium transition-colors"
        aria-expanded={isOpen}
      >
        {item.label}
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && item.children && (
        <ul className="ml-4 mt-1 space-y-1 border-l-2 border-[#6EC1E4]/30">
          {item.children.map((child) => (
            <li key={child.label}>
              <Link
                href={child.href}
                onClick={onItemClick}
                className="block py-2 px-4 text-sm text-[#7A7A7A] hover:text-[#4274BE] hover:bg-[#6EC1E4]/10 rounded-lg transition-colors"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

