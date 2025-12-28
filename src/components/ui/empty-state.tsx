import { FileQuestion, Search, Calendar, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: 'search' | 'file' | 'calendar' | 'briefcase';
  className?: string;
  children?: React.ReactNode;
}

const iconMap = {
  search: Search,
  file: FileQuestion,
  calendar: Calendar,
  briefcase: Briefcase,
};

export function EmptyState({
  title = 'Nessun risultato',
  description = 'Non sono stati trovati elementi corrispondenti ai criteri di ricerca.',
  icon = 'file',
  className,
  children,
}: EmptyStateProps) {
  const IconComponent = iconMap[icon];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-16 px-4',
        className
      )}
    >
      <div className="p-4 rounded-full bg-[#6EC1E4]/10 text-[#7A7A7A] mb-6">
        <IconComponent className="h-12 w-12" />
      </div>
      <h3 className="text-xl font-semibold text-[#54595F] mb-2">{title}</h3>
      <p className="text-[#7A7A7A] max-w-md mb-6">{description}</p>
      {children}
    </div>
  );
}

