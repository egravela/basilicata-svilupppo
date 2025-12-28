import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  stato: 'aperto' | 'chiuso';
  giorni_rimanenti?: number | null;
  showDays?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function StatusBadge({
  stato,
  giorni_rimanenti,
  showDays = true,
  size = 'md',
  className,
}: StatusBadgeProps) {
  const isAperto = stato === 'aperto';

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  if (isAperto) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <Badge
          className={cn(
            'bg-[#059669] hover:bg-[#047857] text-white font-medium',
            sizeClasses[size]
          )}
        >
          <CheckCircle className="h-3.5 w-3.5 mr-1" />
          Aperto
        </Badge>
        {showDays && giorni_rimanenti !== null && giorni_rimanenti !== undefined && (
          <CountdownBadge days={giorni_rimanenti} size={size} />
        )}
      </div>
    );
  }

  return (
    <Badge
      className={cn(
        'bg-[#dc2626] hover:bg-[#b91c1c] text-white font-medium',
        sizeClasses[size],
        className
      )}
    >
      <XCircle className="h-3.5 w-3.5 mr-1" />
      Chiuso
    </Badge>
  );
}

interface CountdownBadgeProps {
  days: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CountdownBadge({ days, size = 'md', className }: CountdownBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  // Color based on urgency
  let colorClass = 'bg-[#6EC1E4] text-[#003E58]'; // Default - plenty of time
  
  if (days <= 7) {
    colorClass = 'bg-[#dc2626] text-white'; // Urgent - less than a week
  } else if (days <= 30) {
    colorClass = 'bg-[#f59e0b] text-white'; // Warning - less than a month
  }

  const label = days === 0 ? 'Scade oggi' : days === 1 ? 'Scade domani' : `${days} giorni`;

  return (
    <Badge
      variant="secondary"
      className={cn(
        'font-medium',
        colorClass,
        sizeClasses[size],
        className
      )}
    >
      <Clock className="h-3.5 w-3.5 mr-1" />
      {label}
    </Badge>
  );
}

