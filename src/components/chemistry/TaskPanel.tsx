import { CheckCircle2, Circle, ChevronRight, Trophy, Lightbulb, Star } from 'lucide-react';
import { ChemTask, CATEGORY_COLORS, CATEGORY_LABELS } from '@/data/tasks';
import { cn } from '@/lib/utils';

interface TaskPanelProps {
  tasks: ChemTask[];
  completedTaskIds: Set<string>;
  totalXp: number;
  onClose?: () => void;
}

export function TaskPanel({ tasks, completedTaskIds, totalXp }: TaskPanelProps) {
  const completed = tasks.filter((t) => completedTaskIds.has(t.id));
  const pending = tasks.filter((t) => !completedTaskIds.has(t.id));

  return (
    <div className="flex flex-col h-full border-l border-border bg-card w-72 shrink-0">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/30">
          <Trophy className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h2 className="font-courier-prime font-bold text-sm text-foreground tracking-widest uppercase">
            Missions
          </h2>
          <p className="text-[10px] text-muted-foreground">
            {completed.length}/{tasks.length} completed
          </p>
        </div>

        {/* XP badge */}
        <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded-md bg-accent/10 border border-accent/20">
          <Star className="w-3 h-3 text-accent fill-accent" />
          <span className="font-courier-prime font-bold text-xs text-accent">{totalXp}</span>
          <span className="text-[9px] text-muted-foreground">XP</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-700"
              style={{
                width: tasks.length > 0 ? `${(completed.length / tasks.length) * 100}%` : '0%',
              }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground font-courier-prime">
            {tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0}%
          </span>
        </div>
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {/* Active tasks */}
        {pending.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-primary/70 font-courier-prime">
                Active
              </span>
              <div className="flex-1 h-px bg-primary/10" />
              <span className="text-[9px] text-muted-foreground">{pending.length}</span>
            </div>
            <div className="space-y-1.5">
              {pending.map((task) => (
                <TaskCard key={task.id} task={task} completed={false} />
              ))}
            </div>
          </div>
        )}

        {/* Completed tasks */}
        {completed.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-green-400/70 font-courier-prime">
                Completed
              </span>
              <div className="flex-1 h-px bg-green-400/10" />
              <span className="text-[9px] text-muted-foreground">{completed.length}</span>
            </div>
            <div className="space-y-1.5">
              {completed.map((task) => (
                <TaskCard key={task.id} task={task} completed={true} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t border-border">
        <p className="text-[10px] text-muted-foreground/60 text-center font-dm-sans">
          Complete missions to earn XP
        </p>
      </div>
    </div>
  );
}

function TaskCard({ task, completed }: { task: ChemTask; completed: boolean }) {
  return (
    <div
      className={cn(
        'rounded-lg border p-2.5 transition-all duration-200',
        completed
          ? 'border-green-500/20 bg-green-500/5 opacity-60'
          : 'border-border bg-muted/40 hover:border-border/80 hover:bg-muted/60',
      )}
    >
      <div className="flex items-start gap-2">
        {/* Check icon */}
        <div className="shrink-0 mt-0.5">
          {completed ? (
            <CheckCircle2 className="w-4 h-4 text-green-400" />
          ) : (
            <Circle className="w-4 h-4 text-muted-foreground/40" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          {/* Category chip + XP */}
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className={cn(
                'text-[8px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded border font-courier-prime',
                CATEGORY_COLORS[task.category],
              )}
            >
              {CATEGORY_LABELS[task.category]}
            </span>
            <span className="text-[9px] text-accent font-courier-prime font-bold ml-auto">
              +{task.xp} XP
            </span>
          </div>

          {/* Title */}
          <p
            className={cn(
              'text-xs font-bold font-courier-prime leading-tight',
              completed ? 'text-muted-foreground line-through' : 'text-foreground',
            )}
          >
            {task.title}
          </p>

          {/* Description */}
          <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">
            {task.description}
          </p>

          {/* Hint */}
          {task.hint && !completed && (
            <div className="flex items-start gap-1 mt-1.5">
              <Lightbulb className="w-2.5 h-2.5 text-accent/60 shrink-0 mt-0.5" />
              <p className="text-[9px] text-muted-foreground/60 italic">{task.hint}</p>
            </div>
          )}
        </div>

        {!completed && (
          <ChevronRight className="w-3 h-3 text-muted-foreground/30 shrink-0 mt-0.5" />
        )}
      </div>
    </div>
  );
}
