export interface Combination {
  inputs: [string, string];   // element IDs (order doesn't matter)
  output: string;              // resulting element ID
  reactionType: 'synthesis' | 'ionic' | 'combustion' | 'oxidation' | 'acid-base';
  equation: string;            // balanced chemical equation string
  description: string;         // what happens in the reaction
}

export const COMBINATIONS: Combination[] = [
  { inputs: ['H', 'O'], output: 'H2O', reactionType: 'synthesis', equation: '2H₂ + O₂ → 2H₂O', description: 'Hydrogen combustion produces water!' },
  { inputs: ['Na', 'Cl'], output: 'NaCl', reactionType: 'ionic', equation: '2Na + Cl₂ → 2NaCl', description: 'Sodium and chlorine bond ionically to form table salt.' },
  { inputs: ['C', 'O'], output: 'CO2', reactionType: 'combustion', equation: 'C + O₂ → CO₂', description: 'Carbon burns in oxygen to create carbon dioxide.' },
  { inputs: ['H', 'S'], output: 'H2SO4', reactionType: 'synthesis', equation: '2H₂ + SO₃ → H₂SO₄', description: 'Hydrogen and sulfur form the backbone of sulfuric acid.' },
  { inputs: ['N', 'H'], output: 'NH3', reactionType: 'synthesis', equation: 'N₂ + 3H₂ → 2NH₃', description: 'The Haber process — nitrogen and hydrogen form ammonia.' },
  { inputs: ['C', 'N'], output: 'CO', reactionType: 'synthesis', equation: '2C + O₂ → 2CO', description: 'Incomplete combustion of carbon produces carbon monoxide.' },
  { inputs: ['Fe', 'O'], output: 'Fe2O3', reactionType: 'oxidation', equation: '4Fe + 3O₂ → 2Fe₂O₃', description: 'Iron slowly oxidizes in the presence of oxygen — rust forms!' },
  { inputs: ['Ca', 'C'], output: 'CaCO3', reactionType: 'synthesis', equation: 'CaO + CO₂ → CaCO₃', description: 'Calcium and carbon combine to form limestone.' },
  { inputs: ['H', 'P'], output: 'H3PO4', reactionType: 'acid-base', equation: 'P₂O₅ + 3H₂O → 2H₃PO₄', description: 'Phosphorus and hydrogen react to form phosphoric acid.' },
  { inputs: ['Fe', 'S'], output: 'FeS', reactionType: 'synthesis', equation: 'Fe + S → FeS', description: 'Iron and sulfur bond directly to form iron sulfide — fool\'s gold!' },
  { inputs: ['N', 'O'], output: 'NO2', reactionType: 'oxidation', equation: 'N₂ + 2O₂ → 2NO₂', description: 'Nitrogen and oxygen form the brown smog gas nitrogen dioxide.' },
  { inputs: ['Ca', 'O'], output: 'CaO', reactionType: 'combustion', equation: '2Ca + O₂ → 2CaO', description: 'Calcium burns in oxygen to produce quicklime.' },
  { inputs: ['H2SO4', 'H2O'], output: 'H2SO3', reactionType: 'acid-base', equation: 'SO₂ + H₂O → H₂SO₃', description: 'Sulfuric acid diluted with water forms sulfurous acid.' },
  { inputs: ['Ca', 'P'], output: 'Ca3PO4', reactionType: 'synthesis', equation: '3Ca + 2P + 4O₂ → Ca₃(PO₄)₂', description: 'Calcium and phosphorus combine to form the mineral in your bones!' },
  { inputs: ['Na', 'H2O'], output: 'NaOH', reactionType: 'ionic', equation: '2Na + 2H₂O → 2NaOH + H₂', description: 'Sodium reacts violently with water to form sodium hydroxide (lye).' },
];

// Helper: get combination result for two element IDs (order-independent)
export function getCombination(id1: string, id2: string): Combination | undefined {
  return COMBINATIONS.find(
    (c) =>
      (c.inputs[0] === id1 && c.inputs[1] === id2) ||
      (c.inputs[0] === id2 && c.inputs[1] === id1)
  );
}
