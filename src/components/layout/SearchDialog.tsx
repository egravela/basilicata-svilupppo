'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, FileText, Briefcase, Calendar, Newspaper, File } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const searchCategories = [
  { id: 'all', label: 'Tutto', icon: Search },
  { id: 'incentivo', label: 'Incentivi', icon: Briefcase },
  { id: 'progetto', label: 'Progetti', icon: FileText },
  { id: 'news', label: 'News', icon: Newspaper },
  { id: 'evento', label: 'Eventi', icon: Calendar },
  { id: 'documento', label: 'Documenti', icon: File },
] as const;

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  // Handle keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpenChange(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onOpenChange]);

  const handleSearch = useCallback(() => {
    if (!query.trim()) return;

    const searchParams = new URLSearchParams();
    searchParams.set('q', query.trim());
    if (category !== 'all') {
      searchParams.set('tipo', category);
    }

    router.push(`/ricerca?${searchParams.toString()}`);
    onOpenChange(false);
    setQuery('');
    setCategory('all');
  }, [query, category, router, onOpenChange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 gap-0">
        <DialogTitle className="sr-only">Ricerca nel sito</DialogTitle>
        
        {/* Search Input */}
        <div className="flex items-center border-b px-4">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <Input
            placeholder="Cerca incentivi, progetti, news..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg py-6 px-3"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border bg-muted px-2 text-xs text-muted-foreground">
            <span className="text-xs">ESC</span>
          </kbd>
        </div>

        {/* Category Filters */}
        <div className="p-4 border-b">
          <p className="text-sm text-muted-foreground mb-3">Cerca in:</p>
          <div className="flex flex-wrap gap-2">
            {searchCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Button
                  key={cat.id}
                  variant={category === cat.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCategory(cat.id)}
                  className={
                    category === cat.id
                      ? 'bg-[#4274BE] hover:bg-[#003E58]'
                      : 'hover:bg-[#6EC1E4]/10 hover:border-[#4274BE]'
                  }
                >
                  <Icon className="h-4 w-4 mr-1" />
                  {cat.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Search Suggestions / Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Premi <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Invio</kbd> per cercare
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
              >
                <X className="h-4 w-4 mr-1" />
                Cancella
              </Button>
              <Button
                size="sm"
                onClick={handleSearch}
                disabled={!query.trim()}
                className="bg-[#4274BE] hover:bg-[#003E58]"
              >
                <Search className="h-4 w-4 mr-1" />
                Cerca
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

