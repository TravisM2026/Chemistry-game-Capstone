export interface ChemElement {
  id: string;
  symbol: string;
  name: string;
  category: 'element' | 'compound' | 'molecule';
  color: string;       // CSS variable name like 'element-oxygen'
  emoji: string;       // visual representation
  description: string; // educational blurb
  atomicNumber?: number;
  discovered: boolean; // starts true for base elements, false for compounds
}

export const BASE_ELEMENTS: ChemElement[] = [
  { id: 'H', symbol: 'H', name: 'Hydrogen', category: 'element', color: 'element-hydrogen', emoji: '⚪', description: 'The lightest and most abundant element in the universe.', atomicNumber: 1, discovered: true },
  { id: 'O', symbol: 'O', name: 'Oxygen', category: 'element', color: 'element-oxygen', emoji: '🔵', description: 'Essential for respiration and combustion.', atomicNumber: 8, discovered: true },
  { id: 'C', symbol: 'C', name: 'Carbon', category: 'element', color: 'element-carbon', emoji: '⬛', description: 'The backbone of all organic molecules.', atomicNumber: 6, discovered: true },
  { id: 'N', symbol: 'N', name: 'Nitrogen', category: 'element', color: 'element-nitrogen', emoji: '🟦', description: 'Makes up 78% of Earth\'s atmosphere.', atomicNumber: 7, discovered: true },
  { id: 'Na', symbol: 'Na', name: 'Sodium', category: 'element', color: 'element-sodium', emoji: '🟡', description: 'A highly reactive alkali metal.', atomicNumber: 11, discovered: true },
  { id: 'Cl', symbol: 'Cl', name: 'Chlorine', category: 'element', color: 'element-chlorine', emoji: '🟢', description: 'A toxic yellow-green halogen gas.', atomicNumber: 17, discovered: true },
  { id: 'Fe', symbol: 'Fe', name: 'Iron', category: 'element', color: 'element-iron', emoji: '🔩', description: 'The most used metal in civilization.', atomicNumber: 26, discovered: true },
  { id: 'S', symbol: 'S', name: 'Sulfur', category: 'element', color: 'element-sulfur', emoji: '🟨', description: 'A brittle yellow nonmetal with a distinctive smell.', atomicNumber: 16, discovered: true },
  { id: 'Ca', symbol: 'Ca', name: 'Calcium', category: 'element', color: 'element-calcium', emoji: '🦴', description: 'Essential for bones and teeth.', atomicNumber: 20, discovered: true },
  { id: 'P', symbol: 'P', name: 'Phosphorus', category: 'element', color: 'element-phosphorus', emoji: '🔴', description: 'Critical for DNA and ATP energy molecules.', atomicNumber: 15, discovered: true },
];

// Discovered compounds start as discovered: false, will be unlocked during play
export const COMPOUNDS: ChemElement[] = [
  { id: 'H2O', symbol: 'H₂O', name: 'Water', category: 'compound', color: 'element-water', emoji: '💧', description: 'The universal solvent. H + H + O bonded together.', discovered: false },
  { id: 'NaCl', symbol: 'NaCl', name: 'Salt', category: 'compound', color: 'element-salt', emoji: '🧂', description: 'Table salt! Formed by the ionic bond between sodium and chlorine.', discovered: false },
  { id: 'CO2', symbol: 'CO₂', name: 'Carbon Dioxide', category: 'compound', color: 'element-co2', emoji: '💨', description: 'Greenhouse gas. Plants absorb it to make food via photosynthesis.', discovered: false },
  { id: 'H2SO4', symbol: 'H₂SO₄', name: 'Sulfuric Acid', category: 'compound', color: 'element-acid', emoji: '⚗️', description: 'One of the most important industrial chemicals.', discovered: false },
  { id: 'NH3', symbol: 'NH₃', name: 'Ammonia', category: 'compound', color: 'element-ammonia', emoji: '🌫️', description: 'Used in fertilizers. Sharp, pungent smell.', discovered: false },
  { id: 'CO', symbol: 'CO', name: 'Carbon Monoxide', category: 'compound', color: 'element-co', emoji: '⚠️', description: 'A deadly colorless, odorless gas. Bonds to hemoglobin.', discovered: false },
  { id: 'Fe2O3', symbol: 'Fe₂O₃', name: 'Rust', category: 'compound', color: 'element-rust', emoji: '🦀', description: 'Iron oxide. What happens when iron meets oxygen over time.', discovered: false },
  { id: 'CaCO3', symbol: 'CaCO₃', name: 'Limestone', category: 'compound', color: 'element-limestone', emoji: '🪨', description: 'Calcium carbonate — forms shells, chalk, and marble.', discovered: false },
  { id: 'H3PO4', symbol: 'H₃PO₄', name: 'Phosphoric Acid', category: 'compound', color: 'element-phosphoric', emoji: '🧪', description: 'Found in cola drinks and used in fertilizers.', discovered: false },
  { id: 'FeS', symbol: 'FeS', name: 'Iron Sulfide', category: 'compound', color: 'element-irons', emoji: '⛏️', description: 'Fool\'s gold! Iron and sulfur combined.', discovered: false },
  { id: 'NO2', symbol: 'NO₂', name: 'Nitrogen Dioxide', category: 'compound', color: 'element-no2', emoji: '🟠', description: 'Brown gas responsible for smog and acid rain.', discovered: false },
  { id: 'CaO', symbol: 'CaO', name: 'Quicklime', category: 'compound', color: 'element-quicklime', emoji: '🔥', description: 'Calcium oxide — used in cement and mortar.', discovered: false },
  { id: 'H2SO3', symbol: 'H₂SO₃', name: 'Sulfurous Acid', category: 'compound', color: 'element-sulfurous', emoji: '🌧️', description: 'Forms when sulfur dioxide dissolves in water. Causes acid rain.', discovered: false },
  { id: 'Ca3PO4', symbol: 'Ca₃PO₄', name: 'Calcium Phosphate', category: 'compound', color: 'element-caphos', emoji: '🦷', description: 'The main mineral in bones and teeth.', discovered: false },
  { id: 'NaOH', symbol: 'NaOH', name: 'Lye', category: 'compound', color: 'element-lye', emoji: '🧼', description: 'Sodium hydroxide — used in soap-making and drain cleaners.', discovered: false },
];

export const ALL_ELEMENTS = [...BASE_ELEMENTS, ...COMPOUNDS];
