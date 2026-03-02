# Chem Lab — Chemistry Alchemy Game

An educational chemistry game inspired by Little Alchemy. Drag elements onto the lab canvas, combine them, and discover chemical compounds with real balanced equations.

## How to Play

1. **Pick an element** from the left panel by clicking it — it gets placed on the canvas
2. **Drag elements** around the canvas to position them
3. **Combine two elements** by dragging them close together (within ~50px)
4. **Watch the reaction** — a popup shows the balanced equation, reaction type, and science behind it
5. **Discover compounds** — newly found compounds unlock in your panel for further combinations

## Features

- 10 base elements (H, O, C, N, Na, Cl, Fe, S, Ca, P)
- 15 discoverable compounds (H₂O, NaCl, CO₂, NH₃, Fe₂O₃, and more)
- 15 reaction recipes with real balanced chemical equations
- Reaction types: Synthesis, Ionic, Combustion, Oxidation, Acid-Base
- SVG connection lines between nearby combinable elements
- Discovery toast notifications
- Particle burst animations on successful reactions
- Search/filter the element panel
- Mobile-friendly (touch events supported)

## File Structure

```
src/
  data/
    elements.ts        — ChemElement definitions (base + compounds)
    combinations.ts    — Reaction recipes + getCombination() helper
  components/
    chemistry/
      ElementCard.tsx      — Panel display card per element
      CanvasElement.tsx    — Draggable element tile on canvas
      ElementPanel.tsx     — Left sidebar with all elements
      LabCanvas.tsx        — Main workspace with proximity detection
      ReactionPopup.tsx    — Animated reaction result modal
      DiscoveryToast.tsx   — New compound notification
  pages/
    Index.tsx              — Game state management + layout
```

## Design

- Dark navy chemistry lab aesthetic
- Fonts: Courier Prime (symbols) + DM Sans (UI)
- Color: Electric cyan primary (#00d4ff) + warm amber accent
- Smooth drag-and-drop via mouse/touch events (no HTML drag API)
