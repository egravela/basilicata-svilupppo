'use client';

import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import {
  Briefcase,
  FileText,
  Newspaper,
  Calendar,
  File,
  Users,
  Euro,
  Target,
  type LucideIcon,
} from 'lucide-react';

interface KPICounterProps {
  value: number | string;
  label: string;
  prefix?: string;
  suffix?: string;
  icon?: string;
  className?: string;
  animate?: boolean;
}

const iconMap: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  'file-text': FileText,
  newspaper: Newspaper,
  calendar: Calendar,
  file: File,
  users: Users,
  euro: Euro,
  target: Target,
};

export function KPICounter({
  value,
  label,
  prefix = '',
  suffix = '',
  icon = 'target',
  className,
  animate = true,
}: KPICounterProps) {
  const [displayValue, setDisplayValue] = useState(animate ? 0 : Number(value));
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const numericValue = typeof value === 'string' ? parseFloat(value) || 0 : value;
  const IconComponent = iconMap[icon] || Target;

  useEffect(() => {
    if (!animate || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounter();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [animate, hasAnimated, numericValue]);

  const animateCounter = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = numericValue / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, stepDuration);
  };

  const formattedValue = displayValue.toLocaleString('it-IT');

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-sm border border-border hover:shadow-md transition-shadow',
        className
      )}
    >
      <div className="p-3 rounded-full bg-[#6EC1E4]/10 text-[#4274BE] mb-4">
        <IconComponent className="h-8 w-8" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-[#003E58] mb-2">
        {prefix}
        {formattedValue}
        {suffix}
      </div>
      <p className="text-[#7A7A7A] font-medium">{label}</p>
    </div>
  );
}

interface KPISectionProps {
  title?: string;
  items: Array<{
    kpi_label: string;
    kpi_valore: string | number;
    kpi_prefisso?: string;
    kpi_suffisso?: string;
    kpi_icona?: string;
  }>;
  className?: string;
}

export function KPISection({ title, items, className }: KPISectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className={cn('py-16 bg-gray-50', className)}>
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[#003E58] mb-10">
            {title}
          </h2>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, index) => (
            <KPICounter
              key={index}
              value={item.kpi_valore}
              label={item.kpi_label}
              prefix={item.kpi_prefisso}
              suffix={item.kpi_suffisso}
              icon={item.kpi_icona}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

