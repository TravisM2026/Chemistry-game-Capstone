import { useEffect } from 'react';
import { ChemElement } from '@/data/elements';
import { cn } from '@/lib/utils';
import { FlaskConical } from 'lucide-react';

interface DiscoveryToastProps {
  element: ChemElement | null;
  onHide: () => void;
}

export function DiscoveryToast({ element, onHide }: DiscoveryToastProps) {
  useEffect(() => {
    if (!element) return;
    const timer = setTimeout(onHide, 3000);
    return () => clearTimeout(timer);
  }, [element, onHide]);

  if (!element) return null;

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-40',
        'flex items-center gap-3 px-4 py-3 rounded-xl',
        'bg-card border border-accent/40 shadow-[0_0_24px_4px_hsl(45_95%_65%/0.25)]',
        'animate-slide-up',
        'min-w-[220px] max-w-[340px]'
      )}
    >
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 shrink-0">
        <FlaskConical className="w-4 h-4 text-accent" />
      </div>
      <div className="min-w-0">
        <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-accent font-courier-prime mb-0.5">
          New Compound!
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-courier-prime font-bold text-sm text-foreground">
            {element.symbol}
          </span>
          <span className="text-xs text-muted-foreground font-dm-sans truncate">
            {element.name}
          </span>
        </div>
      </div>
      <span className="text-xl shrink-0 ml-1">{element.emoji}</span>
    </div>
  );
}
