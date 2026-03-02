import { ChemElement } from '@/data/elements';
import { cn } from '@/lib/utils';

interface ElementCardProps {
  element: ChemElement;
  onClick: (element: ChemElement) => void;
  compact?: boolean;
}

const categoryColors: Record<string, { border: string; glow: string; badge: string }> = {
  element: {
    border: 'border-primary/40 hover:border-primary',
    glow: 'hover:shadow-[0_0_16px_2px_hsl(195_100%_60%/0.4)]',
    badge: 'bg-primary/20 text-primary',
  },
  compound: {
    border: 'border-accent/40 hover:border-accent',
    glow: 'hover:shadow-[0_0_16px_2px_hsl(45_95%_65%/0.4)]',
    badge: 'bg-accent/20 text-accent',
  },
  molecule: {
    border: 'border-accent/40 hover:border-accent',
    glow: 'hover:shadow-[0_0_16px_2px_hsl(45_95%_65%/0.4)]',
    badge: 'bg-accent/20 text-accent',
  },
};

export function ElementCard({ element, onClick, compact = false }: ElementCardProps) {
  const colors = categoryColors[element.category] ?? categoryColors.element;
  const isLocked = !element.discovered;

  return (
    <button
      onClick={() => !isLocked && onClick(element)}
      disabled={isLocked}
      className={cn(
        'relative group w-full text-left rounded-lg border bg-card transition-all duration-200',
        'cursor-pointer select-none',
        isLocked
          ? 'border-border/30 opacity-40 cursor-not-allowed'
          : cn(colors.border, colors.glow, 'hover:scale-[1.03] hover:bg-card/80 active:scale-[0.98]'),
        compact ? 'p-2' : 'p-3'
      )}
    >
      {/* Atomic number badge */}
      {element.atomicNumber !== undefined && !isLocked && (
        <span
          className={cn(
            'absolute top-1 right-1.5 text-[9px] font-bold font-courier-prime leading-none',
            colors.badge,
            'px-1 py-0.5 rounded'
          )}
        >
          {element.atomicNumber}
        </span>
      )}

      {/* Locked overlay */}
      {isLocked && (
        <span className="absolute top-1 right-1.5 text-[10px] text-muted-foreground">
          🔒
        </span>
      )}

      {compact ? (
        <div className="flex items-center gap-2">
          <span className="text-lg leading-none">{isLocked ? '❓' : element.emoji}</span>
          <div className="min-w-0">
            <div
              className={cn(
                'font-courier-prime font-bold leading-none truncate',
                isLocked ? 'text-muted-foreground' : 'text-foreground',
                'text-sm'
              )}
            >
              {isLocked ? '???' : element.symbol}
            </div>
            <div className="text-[10px] text-muted-foreground truncate mt-0.5">
              {isLocked ? 'Undiscovered' : element.name}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center gap-1 pt-1">
          <span className="text-2xl leading-none">{isLocked ? '❓' : element.emoji}</span>
          <div
            className={cn(
              'font-courier-prime font-bold text-lg leading-none mt-1',
              isLocked ? 'text-muted-foreground' : 'text-foreground'
            )}
          >
            {isLocked ? '???' : element.symbol}
          </div>
          <div className="text-[11px] text-muted-foreground">
            {isLocked ? 'Undiscovered' : element.name}
          </div>
        </div>
      )}
    </button>
  );
}
