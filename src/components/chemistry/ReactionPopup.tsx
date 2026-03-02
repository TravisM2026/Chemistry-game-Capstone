import { Combination } from '@/data/combinations';
import { ChemElement } from '@/data/elements';
import { cn } from '@/lib/utils';
import { Zap, Sparkles } from 'lucide-react';

interface ReactionPopupProps {
  combination: Combination;
  result: ChemElement;
  isNew: boolean;
  onDismiss: () => void;
}

const reactionTypeConfig: Record<
  string,
  { label: string; color: string; bg: string; border: string }
> = {
  synthesis: {
    label: 'SYNTHESIS',
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/30',
  },
  ionic: {
    label: 'IONIC BOND',
    color: 'text-accent',
    bg: 'bg-accent/10',
    border: 'border-accent/30',
  },
  combustion: {
    label: 'COMBUSTION',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/30',
  },
  oxidation: {
    label: 'OXIDATION',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30',
  },
  'acid-base': {
    label: 'ACID-BASE',
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
    border: 'border-violet-400/30',
  },
};

export function ReactionPopup({ combination, result, isNew, onDismiss }: ReactionPopupProps) {
  const typeConfig =
    reactionTypeConfig[combination.reactionType] ?? reactionTypeConfig.synthesis;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onDismiss}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />

      {/* Burst particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-reaction-burst"
            style={{
              left: '50%',
              top: '50%',
              background: i % 2 === 0 ? 'hsl(195 100% 60%)' : 'hsl(45 95% 65%)',
              transform: `rotate(${i * 45}deg) translateX(80px)`,
              animationDelay: `${i * 0.05}s`,
              opacity: 0.8,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div
        className={cn(
          'relative z-10 w-full max-w-sm mx-4 rounded-2xl border bg-card p-6 text-center',
          'shadow-[0_0_60px_10px_hsl(195_100%_60%/0.15)]',
          'animate-pop-in',
          result.category === 'compound'
            ? 'border-accent/40 shadow-[0_0_60px_10px_hsl(45_95%_65%/0.15)]'
            : 'border-primary/40'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* New discovery badge */}
        {isNew && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] font-bold tracking-wider font-courier-prime shadow-lg">
              <Sparkles className="w-3 h-3" />
              NEW DISCOVERY!
            </div>
          </div>
        )}

        {/* Reaction type badge */}
        <div className="flex justify-center mb-4">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest border font-courier-prime',
              typeConfig.color,
              typeConfig.bg,
              typeConfig.border
            )}
          >
            <Zap className="w-3 h-3" />
            {typeConfig.label}
          </span>
        </div>

        {/* Result element */}
        <div className="mb-4">
          <div className="text-5xl mb-2">{result.emoji}</div>
          <div
            className={cn(
              'font-courier-prime font-bold text-3xl mb-1',
              result.category === 'compound' ? 'text-accent' : 'text-primary'
            )}
          >
            {result.symbol}
          </div>
          <div className="text-foreground font-semibold text-lg">{result.name}</div>
        </div>

        {/* Equation */}
        <div className="bg-muted rounded-xl px-4 py-3 mb-4">
          <div className="font-courier-prime text-primary text-sm font-bold mb-1">
            {combination.equation}
          </div>
          <p className="text-muted-foreground text-xs font-dm-sans">{combination.description}</p>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-xs mb-5 font-dm-sans leading-relaxed">
          {result.description}
        </p>

        {/* Dismiss button */}
        <button
          onClick={onDismiss}
          className={cn(
            'w-full py-2.5 rounded-xl font-courier-prime font-bold text-sm tracking-widest',
            'transition-all duration-200',
            result.category === 'compound'
              ? 'bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_0_20px_4px_hsl(45_95%_65%/0.3)]'
              : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_4px_hsl(195_100%_60%/0.3)]'
          )}
        >
          AMAZING!
        </button>
      </div>
    </div>
  );
}
