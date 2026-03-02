import { useRef } from 'react';
import { Trash2 } from 'lucide-react';
import { ChemElement } from '@/data/elements';
import { CanvasElement } from './CanvasElement';
import { cn } from '@/lib/utils';

export interface CanvasElementData {
  instanceId: string;
  element: ChemElement;
  x: number;
  y: number;
}

interface LabCanvasProps {
  canvasElements: CanvasElementData[];
  onElementMove: (id: string, x: number, y: number) => void;
  onElementRemove: (id: string) => void;
  onCombination: (id1: string, id2: string) => void;
  nearbyPairs: [string, string][];
}

export function LabCanvas({
  canvasElements,
  onElementMove,
  onElementRemove,
  onCombination,
  nearbyPairs,
}: LabCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const highlightedIds = new Set(nearbyPairs.flat());

  const handleDragEnd = (id: string, rawX: number, rawY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) {
      onElementMove(id, rawX, rawY);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = rawX - rect.left;
    const y = rawY - rect.top;
    const clampedX = Math.max(40, Math.min(rect.width - 40, x));
    const clampedY = Math.max(40, Math.min(rect.height - 40, y));
    onElementMove(id, clampedX, clampedY);
  };

  const handleCombine = (id1: string, id2: string) => {
    onCombination(id1, id2);
  };

  const isEmpty = canvasElements.length === 0;

  return (
    <div
      ref={canvasRef}
      className="relative flex-1 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at center, hsl(195 100% 60% / 0.05) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      {/* Background ambiance */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/3 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-accent/3 blur-3xl" />
      </div>

      {/* Clear button */}
      {canvasElements.length > 0 && (
        <button
          onClick={() => canvasElements.forEach((el) => onElementRemove(el.instanceId))}
          className={cn(
            'absolute top-4 right-4 z-50',
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs',
            'bg-muted/80 border border-border text-muted-foreground',
            'hover:bg-destructive/20 hover:border-destructive/40 hover:text-destructive',
            'transition-all duration-200 backdrop-blur-sm'
          )}
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="font-dm-sans">Clear Canvas</span>
        </button>
      )}

      {/* Empty hint */}
      {isEmpty && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-3 animate-pop-in">
            <div className="text-5xl opacity-20">⚗️</div>
            <p className="text-muted-foreground/40 text-sm font-dm-sans">
              ← Click elements to place them here
            </p>
            <p className="text-muted-foreground/25 text-xs font-dm-sans">
              Drag two elements close together to combine them
            </p>
          </div>
        </div>
      )}

      {/* Canvas elements */}
      {canvasElements.map((el) => (
        <CanvasElement
          key={el.instanceId}
          id={el.instanceId}
          element={el.element}
          x={el.x}
          y={el.y}
          isHighlighted={highlightedIds.has(el.instanceId)}
          onDragEnd={handleDragEnd}
          onRemove={onElementRemove}
          onCombine={handleCombine}
        />
      ))}

      {/* Combination connection lines for nearby pairs */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
        {nearbyPairs.map(([id1, id2]) => {
          const el1 = canvasElements.find((e) => e.instanceId === id1);
          const el2 = canvasElements.find((e) => e.instanceId === id2);
          if (!el1 || !el2) return null;
          return (
            <line
              key={`${id1}-${id2}`}
              x1={el1.x}
              y1={el1.y}
              x2={el2.x}
              y2={el2.y}
              stroke="hsl(195 100% 60% / 0.3)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>
    </div>
  );
}
