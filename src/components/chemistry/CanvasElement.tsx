import { useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { ChemElement } from '@/data/elements';
import { cn } from '@/lib/utils';

interface CanvasElementProps {
  id: string;
  element: ChemElement;
  x: number;
  y: number;
  isHighlighted: boolean;
  onDragEnd: (id: string, x: number, y: number) => void;
  onRemove: (id: string) => void;
  onCombine: (id1: string, id2: string) => void;
}

export function CanvasElement({
  id,
  element,
  x,
  y,
  isHighlighted,
  onDragEnd,
  onRemove,
}: CanvasElementProps) {
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x, y });

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      isDragging.current = true;
      startPos.current = {
        x: e.clientX - x,
        y: e.clientY - y,
      };
      currentPos.current = { x, y };

      const handleMouseMove = (moveEvent: MouseEvent) => {
        if (!isDragging.current) return;
        const newX = moveEvent.clientX - startPos.current.x;
        const newY = moveEvent.clientY - startPos.current.y;
        currentPos.current = { x: newX, y: newY };
        onDragEnd(id, newX, newY);
      };

      const handleMouseUp = () => {
        isDragging.current = false;
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    },
    [id, x, y, onDragEnd]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      isDragging.current = true;
      startPos.current = {
        x: touch.clientX - x,
        y: touch.clientY - y,
      };

      const handleTouchMove = (moveEvent: TouchEvent) => {
        if (!isDragging.current) return;
        const t = moveEvent.touches[0];
        const newX = t.clientX - startPos.current.x;
        const newY = t.clientY - startPos.current.y;
        currentPos.current = { x: newX, y: newY };
        onDragEnd(id, newX, newY);
      };

      const handleTouchEnd = () => {
        isDragging.current = false;
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
      };

      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd);
    },
    [id, x, y, onDragEnd]
  );

  const isCompound = element.category === 'compound' || element.category === 'molecule';

  return (
    <div
      className={cn(
        'absolute select-none cursor-grab active:cursor-grabbing',
        'animate-pop-in'
      )}
      style={{ left: x, top: y, transform: 'translate(-50%, -50%)', zIndex: isHighlighted ? 20 : 10 }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div
        className={cn(
          'relative group flex flex-col items-center justify-center',
          'w-16 h-16 rounded-xl border-2 bg-card',
          'transition-all duration-150',
          isHighlighted
            ? isCompound
              ? 'border-accent shadow-[0_0_24px_6px_hsl(45_95%_65%/0.6)] scale-110'
              : 'border-primary shadow-[0_0_24px_6px_hsl(195_100%_60%/0.6)] scale-110'
            : isCompound
            ? 'border-accent/40 shadow-[0_0_8px_1px_hsl(45_95%_65%/0.2)]'
            : 'border-primary/40 shadow-[0_0_8px_1px_hsl(195_100%_60%/0.2)]',
          isHighlighted && 'animate-shimmer-glow'
        )}
      >
        {/* Remove button */}
        <button
          onMouseDown={(e) => {
            e.stopPropagation();
          }}
          onClick={(e) => {
            e.stopPropagation();
            onRemove(id);
          }}
          className={cn(
            'absolute -top-2 -right-2 w-5 h-5 rounded-full',
            'bg-destructive text-destructive-foreground',
            'flex items-center justify-center',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-150',
            'hover:scale-110 z-30 cursor-pointer'
          )}
        >
          <X className="w-3 h-3" />
        </button>

        <span className="text-xl leading-none">{element.emoji}</span>
        <span
          className={cn(
            'font-courier-prime font-bold text-xs leading-none mt-1',
            isCompound ? 'text-accent' : 'text-primary'
          )}
        >
          {element.symbol}
        </span>
      </div>

      {/* Reaction ripple when highlighted */}
      {isHighlighted && (
        <div
          className={cn(
            'absolute inset-0 rounded-xl pointer-events-none',
            'animate-reaction-burst',
            isCompound
              ? 'border-2 border-accent/60'
              : 'border-2 border-primary/60'
          )}
          style={{ transform: 'translate(-50%, -50%)', left: '50%', top: '50%', width: '100%', height: '100%' }}
        />
      )}
    </div>
  );
}
