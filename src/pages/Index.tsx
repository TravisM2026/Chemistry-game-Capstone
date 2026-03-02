import { useState, useCallback, useRef } from 'react';
import { Atom, ClipboardList } from 'lucide-react';
import { ChemElement, ALL_ELEMENTS, BASE_ELEMENTS } from '@/data/elements';
import { getCombination, Combination } from '@/data/combinations';
import { ElementPanel } from '@/components/chemistry/ElementPanel';
import { LabCanvas, CanvasElementData } from '@/components/chemistry/LabCanvas';
import { ReactionPopup } from '@/components/chemistry/ReactionPopup';
import { DiscoveryToast } from '@/components/chemistry/DiscoveryToast';
import { TaskPanel } from '@/components/chemistry/TaskPanel';
import { TaskCompleteToast } from '@/components/chemistry/TaskCompleteToast';
import { TASKS, ChemTask, checkTaskCompletion } from '@/data/tasks';
import { cn } from '@/lib/utils';

interface ActiveReaction {
  combination: Combination;
  result: ChemElement;
  isNew: boolean;
}

const COMBINE_DISTANCE = 50;
const NEARBY_DISTANCE = 80;

const BASE_ELEMENT_IDS = BASE_ELEMENTS.map((e) => e.id);

let instanceCounter = 0;
function newInstanceId(): string {
  instanceCounter += 1;
  return `inst-${instanceCounter}`;
}

export default function Index() {
  const [allElements, setAllElements] = useState<ChemElement[]>(() =>
    ALL_ELEMENTS.map((e) => ({ ...e }))
  );
  const [canvasElements, setCanvasElements] = useState<CanvasElementData[]>([]);
  const [activeReaction, setActiveReaction] = useState<ActiveReaction | null>(null);
  const [discoveryToast, setDiscoveryToast] = useState<ChemElement | null>(null);
  const [nearbyPairs, setNearbyPairs] = useState<[string, string][]>([]);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const combiningIds = useRef<Set<string>>(new Set());

  // Task state
  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(new Set());
  const [totalXp, setTotalXp] = useState(0);
  const [totalReactions, setTotalReactions] = useState(0);
  const [lastReactionType, setLastReactionType] = useState<string | undefined>();
  const [taskCompleteToast, setTaskCompleteToast] = useState<ChemTask | null>(null);
  const taskCompleteQueue = useRef<ChemTask[]>([]);
  const [showTasks, setShowTasks] = useState(true);

  // Check tasks whenever state changes
  const evaluateTasks = useCallback(
    (
      discoveredIds: Set<string>,
      reactions: number,
      reactionType?: string,
      currentCompleted?: Set<string>
    ) => {
      const completed = currentCompleted ?? completedTaskIds;
      const newlyCompleted: ChemTask[] = [];

      for (const task of TASKS) {
        if (completed.has(task.id)) continue;
        if (checkTaskCompletion(task, discoveredIds, reactions, reactionType)) {
          newlyCompleted.push(task);
        }
      }

      if (newlyCompleted.length > 0) {
        setCompletedTaskIds((prev) => {
          const next = new Set(prev);
          newlyCompleted.forEach((t) => next.add(t.id));
          return next;
        });
        const xpGained = newlyCompleted.reduce((sum, t) => sum + t.xp, 0);
        setTotalXp((prev) => prev + xpGained);
        // Queue toasts
        taskCompleteQueue.current.push(...newlyCompleted);
        if (!taskCompleteToast) {
          const next = taskCompleteQueue.current.shift();
          if (next) setTaskCompleteToast(next);
        }
      }
    },
    [completedTaskIds, taskCompleteToast]
  );

  const computePairs = useCallback(
    (elements: CanvasElementData[]): [string, string][] => {
      const pairs: [string, string][] = [];
      for (let i = 0; i < elements.length; i++) {
        for (let j = i + 1; j < elements.length; j++) {
          const a = elements[i];
          const b = elements[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist <= NEARBY_DISTANCE) {
            pairs.push([a.instanceId, b.instanceId]);
          }
        }
      }
      return pairs;
    },
    []
  );

  const addToCanvas = useCallback(
    (element: ChemElement) => {
      const canvas = canvasContainerRef.current;
      let cx = 400;
      let cy = 300;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        cx = rect.width / 2 + (Math.random() - 0.5) * 160;
        cy = rect.height / 2 + (Math.random() - 0.5) * 120;
      }
      const newEl: CanvasElementData = {
        instanceId: newInstanceId(),
        element,
        x: cx,
        y: cy,
      };
      setCanvasElements((prev) => {
        const updated = [...prev, newEl];
        setNearbyPairs(computePairs(updated));
        return updated;
      });
    },
    [computePairs]
  );

  const executeCombination = useCallback(
    (id1: string, id2: string, combo: Combination) => {
      const pairKey = [id1, id2].sort().join('|');
      if (combiningIds.current.has(pairKey)) return;
      combiningIds.current.add(pairKey);

      setCanvasElements((prev) => {
        const el1 = prev.find((e) => e.instanceId === id1);
        const el2 = prev.find((e) => e.instanceId === id2);
        if (!el1 || !el2) {
          combiningIds.current.delete(pairKey);
          return prev;
        }
        const filtered = prev.filter(
          (e) => e.instanceId !== id1 && e.instanceId !== id2
        );
        setNearbyPairs(computePairs(filtered));
        return filtered;
      });

      setAllElements((prev) => {
        const isNew = prev.some((e) => e.id === combo.output && !e.discovered);
        const updated = prev.map((e) =>
          e.id === combo.output ? { ...e, discovered: true } : e
        );
        const result = updated.find((e) => e.id === combo.output);
        if (result) {
          setActiveReaction({ combination: combo, result, isNew });
          if (isNew) {
            setDiscoveryToast(result);
          }
        }

        // Update task tracking
        const newReactionCount = totalReactions + 1;
        setTotalReactions(newReactionCount);
        setLastReactionType(combo.reactionType);

        const discoveredCompoundIds = new Set(
          updated
            .filter((e) => !BASE_ELEMENT_IDS.includes(e.id) && e.discovered)
            .map((e) => e.id)
        );
        evaluateTasks(discoveredCompoundIds, newReactionCount, combo.reactionType);

        combiningIds.current.delete(pairKey);
        return updated;
      });
    },
    [computePairs, evaluateTasks, totalReactions]
  );

  const handleElementMove = useCallback(
    (id: string, x: number, y: number) => {
      setCanvasElements((prev) => {
        const updated = prev.map((el) =>
          el.instanceId === id ? { ...el, x, y } : el
        );

        const moved = updated.find((e) => e.instanceId === id);
        if (moved) {
          for (const other of updated) {
            if (other.instanceId === id) continue;
            const dist = Math.hypot(moved.x - other.x, moved.y - other.y);
            if (dist <= COMBINE_DISTANCE) {
              const combo = getCombination(moved.element.id, other.element.id);
              if (combo) {
                const pairKey = [id, other.instanceId].sort().join('|');
                if (!combiningIds.current.has(pairKey)) {
                  setTimeout(() => executeCombination(id, other.instanceId, combo), 0);
                }
                break;
              }
            }
          }
        }

        setNearbyPairs(computePairs(updated));
        return updated;
      });
    },
    [computePairs, executeCombination]
  );

  const handleCombination = useCallback(
    (id1: string, id2: string) => {
      setCanvasElements((prev) => {
        const el1 = prev.find((e) => e.instanceId === id1);
        const el2 = prev.find((e) => e.instanceId === id2);
        if (!el1 || !el2) return prev;
        const combo = getCombination(el1.element.id, el2.element.id);
        if (combo) {
          setTimeout(() => executeCombination(id1, id2, combo), 0);
        }
        return prev;
      });
    },
    [executeCombination]
  );

  const handleElementRemove = useCallback(
    (id: string) => {
      setCanvasElements((prev) => {
        const updated = prev.filter((e) => e.instanceId !== id);
        setNearbyPairs(computePairs(updated));
        return updated;
      });
    },
    [computePairs]
  );

  const handleTaskToastHide = useCallback(() => {
    setTaskCompleteToast(null);
    setTimeout(() => {
      const next = taskCompleteQueue.current.shift();
      if (next) setTaskCompleteToast(next);
    }, 300);
  }, []);

  const discoveredCount = allElements.filter(
    (e) => e.discovered && !BASE_ELEMENT_IDS.includes(e.id)
  ).length;

  const totalCompounds = allElements.filter(
    (e) => !BASE_ELEMENT_IDS.includes(e.id)
  ).length;

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-card/50 backdrop-blur-sm shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/30">
            <Atom className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="font-courier-prime font-bold text-base text-foreground tracking-[0.2em] uppercase">
              Chem Lab
            </h1>
            <p className="text-[10px] text-muted-foreground font-dm-sans hidden sm:block">
              Chemistry Alchemy Game
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Discovered counter */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted border border-border">
            <span className="text-[10px] text-muted-foreground font-dm-sans uppercase tracking-wider">
              Discovered
            </span>
            <span className="font-courier-prime font-bold text-sm text-accent">
              {discoveredCount}
            </span>
            <span className="text-muted-foreground text-xs">/</span>
            <span className="font-courier-prime text-sm text-muted-foreground">
              {totalCompounds}
            </span>
          </div>

          {/* XP counter */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
            <span className="text-[10px] text-muted-foreground font-dm-sans uppercase tracking-wider">
              XP
            </span>
            <span className="font-courier-prime font-bold text-sm text-accent">
              {totalXp}
            </span>
          </div>

          {/* Tasks toggle */}
          <button
            onClick={() => setShowTasks((v) => !v)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-dm-sans transition-colors',
              showTasks
                ? 'bg-primary/10 border-primary/30 text-primary'
                : 'bg-muted border-border text-muted-foreground hover:text-foreground'
            )}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Missions</span>
            {completedTaskIds.size < TASKS.length && (
              <span className={cn(
                'text-[9px] font-bold px-1 py-0.5 rounded-full',
                showTasks ? 'bg-primary/20 text-primary' : 'bg-muted-foreground/20 text-muted-foreground'
              )}>
                {TASKS.length - completedTaskIds.size}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden" ref={canvasContainerRef}>
        {/* Element panel */}
        <div className="hidden md:flex">
          <ElementPanel
            elements={allElements}
            onElementSelect={addToCanvas}
          />
        </div>

        {/* Canvas */}
        <LabCanvas
          canvasElements={canvasElements}
          onElementMove={handleElementMove}
          onElementRemove={handleElementRemove}
          onCombination={handleCombination}
          nearbyPairs={nearbyPairs}
        />

        {/* Task panel — desktop */}
        {showTasks && (
          <div className="hidden md:flex">
            <TaskPanel
              tasks={TASKS}
              completedTaskIds={completedTaskIds}
              totalXp={totalXp}
            />
          </div>
        )}
      </div>

      {/* Mobile element panel */}
      <div className="flex md:hidden absolute bottom-0 left-0 right-0 z-20 bg-card border-t border-border px-3 py-2 overflow-x-auto gap-2">
        {allElements
          .filter((e) => e.discovered)
          .map((element) => (
            <button
              key={element.id}
              onClick={() => addToCanvas(element)}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border border-border bg-muted shrink-0 min-w-[52px]"
            >
              <span className="text-base">{element.emoji}</span>
              <span className="text-[9px] font-courier-prime text-foreground font-bold">
                {element.symbol}
              </span>
            </button>
          ))}
      </div>

      {/* Reaction popup */}
      {activeReaction !== null && (
        <ReactionPopup
          combination={activeReaction.combination}
          result={activeReaction.result}
          isNew={activeReaction.isNew}
          onDismiss={() => setActiveReaction(null)}
        />
      )}

      {/* Discovery toast */}
      <DiscoveryToast
        element={discoveryToast}
        onHide={() => setDiscoveryToast(null)}
      />

      {/* Task complete toast */}
      <TaskCompleteToast
        task={taskCompleteToast}
        onHide={handleTaskToastHide}
      />
    </div>
  );
}
