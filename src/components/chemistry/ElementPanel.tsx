import { useState } from 'react';
import { FlaskConical, Search, Atom } from 'lucide-react';
import { ChemElement, BASE_ELEMENTS } from '@/data/elements';
import { ElementCard } from './ElementCard';
import { cn } from '@/lib/utils';

interface ElementPanelProps {
  elements: ChemElement[];
  onElementSelect: (element: ChemElement) => void;
}

export function ElementPanel({ elements, onElementSelect }: ElementPanelProps) {
  const [search, setSearch] = useState('');

  const baseElements = elements.filter((e) => BASE_ELEMENTS.some((b) => b.id === e.id));
  const compounds = elements.filter((e) => !BASE_ELEMENTS.some((b) => b.id === e.id));
  const discoveredCompounds = compounds.filter((c) => c.discovered);
  const totalCompounds = compounds.length;

  const filterFn = (e: ChemElement) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      e.name.toLowerCase().includes(q) ||
      e.symbol.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q)
    );
  };

  const filteredBase = baseElements.filter(filterFn);
  const filteredCompounds = compounds.filter(filterFn);

  return (
    <div className="flex flex-col h-full border-r border-border bg-card w-72 shrink-0">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/30">
          <FlaskConical className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h1 className="font-courier-prime font-bold text-sm text-foreground tracking-widest uppercase">
            Elements Lab
          </h1>
          <p className="text-[10px] text-muted-foreground">
            {discoveredCompounds.length}/{totalCompounds} compounds discovered
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Atom className="w-3 h-3 text-accent shrink-0" />
          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
              style={{
                width: totalCompounds > 0 ? `${(discoveredCompounds.length / totalCompounds) * 100}%` : '0%',
              }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground font-courier-prime">
            {totalCompounds > 0
              ? Math.round((discoveredCompounds.length / totalCompounds) * 100)
              : 0}%
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-border">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search elements..."
            className={cn(
              'w-full pl-8 pr-3 py-1.5 rounded-md text-xs',
              'bg-muted border border-border',
              'text-foreground placeholder:text-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50',
              'font-dm-sans'
            )}
          />
        </div>
      </div>

      {/* Elements list - scrollable */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {/* Base elements section */}
        {filteredBase.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-primary/70 font-courier-prime">
                Base Elements
              </span>
              <div className="flex-1 h-px bg-primary/10" />
              <span className="text-[9px] text-muted-foreground">{filteredBase.length}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {filteredBase.map((element) => (
                <ElementCard
                  key={element.id}
                  element={element}
                  onClick={onElementSelect}
                  compact
                />
              ))}
            </div>
          </div>
        )}

        {/* Compounds section */}
        {filteredCompounds.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-accent/70 font-courier-prime">
                Compounds
              </span>
              <div className="flex-1 h-px bg-accent/10" />
              <span className="text-[9px] text-muted-foreground">
                {discoveredCompounds.length}/{filteredCompounds.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {filteredCompounds.map((element) => (
                <ElementCard
                  key={element.id}
                  element={element}
                  onClick={onElementSelect}
                  compact
                />
              ))}
            </div>
          </div>
        )}

        {filteredBase.length === 0 && filteredCompounds.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-xs">
            No elements match "{search}"
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-2.5 border-t border-border">
        <p className="text-[10px] text-muted-foreground/60 text-center font-dm-sans">
          Click an element to place it on the canvas
        </p>
      </div>
    </div>
  );
}
