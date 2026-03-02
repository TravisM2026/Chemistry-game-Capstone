import { useEffect, useState } from 'react';
import { Trophy, Star } from 'lucide-react';
import { ChemTask } from '@/data/tasks';
import { cn } from '@/lib/utils';

interface TaskCompleteToastProps {
  task: ChemTask | null;
  onHide: () => void;
}

export function TaskCompleteToast({ task, onHide }: TaskCompleteToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!task) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onHide, 400);
    }, 3000);
    return () => clearTimeout(t);
  }, [task, onHide]);

  if (!task) return null;

  return (
    <div
      className={cn(
        'fixed top-20 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl',
        'bg-card border border-accent/40 shadow-xl shadow-accent/10',
        'transition-all duration-400',
        visible
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-8 pointer-events-none',
      )}
      style={{ maxWidth: 280 }}
    >
      {/* Icon */}
      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/15 border border-accent/30 shrink-0">
        <Trophy className="w-4.5 h-4.5 text-accent" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-accent font-bold tracking-widest uppercase font-courier-prime">
          Mission Complete!
        </p>
        <p className="text-xs font-bold text-foreground font-courier-prime truncate">
          {task.title}
        </p>
        <div className="flex items-center gap-1 mt-0.5">
          <Star className="w-2.5 h-2.5 text-accent fill-accent" />
          <span className="text-[10px] text-accent font-courier-prime">+{task.xp} XP</span>
        </div>
      </div>

      {/* Animated ring */}
      <div
        className="absolute inset-0 rounded-xl border-2 border-accent/0 animate-ping-once pointer-events-none"
        style={{
          animation: visible ? 'mission-ring 0.6s ease-out forwards' : 'none',
        }}
      />
    </div>
  );
}
