'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useCallback } from 'react';

interface FilterBarProps {
  years?: string[];
  categories?: { slug: string; name: string }[];
  showSearch?: boolean;
  className?: string;
}

export function FilterBar({
  years = [],
  categories = [],
  showSearch = true,
  className,
}: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentYear = searchParams.get('anno') || '';
  const currentCategory = searchParams.get('categoria') || '';
  const currentSearch = searchParams.get('search') || '';

  const [searchValue, setSearchValue] = useState(currentSearch);

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      // Reset page when filtering
      params.delete('page');
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const handleSearch = () => {
    updateParams('search', searchValue);
  };

  const clearFilters = () => {
    router.push(pathname);
    setSearchValue('');
  };

  const hasActiveFilters = currentYear || currentCategory || currentSearch;

  return (
    <div className={cn('bg-white rounded-lg border border-border p-4', className)}>
      <div className="flex flex-col gap-4">
        {/* Search */}
        {showSearch && (
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cerca..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-9"
              />
            </div>
            <Button onClick={handleSearch} className="bg-[#4274BE] hover:bg-[#003E58]">
              Cerca
            </Button>
          </div>
        )}

        {/* Filters */}
        {(years.length > 0 || categories.length > 0) && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span>Filtra per:</span>
            </div>

            {/* Year filter */}
            {years.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {years.map((year) => (
                  <Button
                    key={year}
                    variant={currentYear === year ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateParams('anno', currentYear === year ? '' : year)}
                    className={cn(
                      currentYear === year && 'bg-[#4274BE] hover:bg-[#003E58]'
                    )}
                  >
                    {year}
                  </Button>
                ))}
              </div>
            )}

            {/* Category filter */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <Button
                    key={cat.slug}
                    variant={currentCategory === cat.slug ? 'default' : 'outline'}
                    size="sm"
                    onClick={() =>
                      updateParams('categoria', currentCategory === cat.slug ? '' : cat.slug)
                    }
                    className={cn(
                      currentCategory === cat.slug && 'bg-[#4274BE] hover:bg-[#003E58]'
                    )}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>
            )}

            {/* Clear filters */}
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-[#7A7A7A] hover:text-[#dc2626]"
              >
                <X className="h-4 w-4 mr-1" />
                Cancella filtri
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

