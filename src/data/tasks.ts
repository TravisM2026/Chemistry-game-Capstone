export type TaskCategory = 'discovery' | 'combination' | 'streak' | 'mastery';

export interface ChemTask {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  xp: number;
  /** If set, the task requires discovering this compound */
  requiresDiscovery?: string[];
  /** If set, requires this many total compounds discovered */
  requiresDiscoveredCount?: number;
  /** If set, requires performing a reaction of this type */
  requiresReactionType?: string;
  /** If set, requires this many total reactions */
  requiresTotalReactions?: number;
  hint?: string;
}

export const TASKS: ChemTask[] = [
  {
    id: 'task-water',
    title: 'First Drop',
    description: 'Discover Water (H₂O)',
    category: 'discovery',
    xp: 50,
    requiresDiscovery: ['H2O'],
    hint: 'Combine Hydrogen and Oxygen',
  },
  {
    id: 'task-salt',
    title: 'Seasoned Scientist',
    description: 'Discover Table Salt (NaCl)',
    category: 'discovery',
    xp: 50,
    requiresDiscovery: ['NaCl'],
    hint: 'Combine Sodium and Chlorine',
  },
  {
    id: 'task-co2',
    title: 'Breathe Out',
    description: 'Discover Carbon Dioxide (CO₂)',
    category: 'discovery',
    xp: 60,
    requiresDiscovery: ['CO2'],
    hint: 'Combine Carbon and Oxygen',
  },
  {
    id: 'task-rust',
    title: 'Iron Age',
    description: 'Discover Rust (Fe₂O₃)',
    category: 'discovery',
    xp: 75,
    requiresDiscovery: ['Fe2O3'],
    hint: 'Let Iron meet Oxygen',
  },
  {
    id: 'task-ammonia',
    title: 'Haber Hero',
    description: 'Discover Ammonia (NH₃)',
    category: 'discovery',
    xp: 80,
    requiresDiscovery: ['NH3'],
    hint: 'Combine Nitrogen and Hydrogen',
  },
  {
    id: 'task-3compounds',
    title: 'Growing Collection',
    description: 'Discover 3 different compounds',
    category: 'combination',
    xp: 100,
    requiresDiscoveredCount: 3,
  },
  {
    id: 'task-5compounds',
    title: 'Lab Veteran',
    description: 'Discover 5 different compounds',
    category: 'combination',
    xp: 150,
    requiresDiscoveredCount: 5,
  },
  {
    id: 'task-all-compounds',
    title: 'Master Chemist',
    description: 'Discover all 15 compounds',
    category: 'mastery',
    xp: 500,
    requiresDiscoveredCount: 15,
  },
  {
    id: 'task-ionic',
    title: 'Ion Ranger',
    description: 'Perform an ionic bond reaction',
    category: 'combination',
    xp: 60,
    requiresReactionType: 'ionic',
    hint: 'Try combining Sodium with Chlorine or Sodium with Water',
  },
  {
    id: 'task-acid',
    title: 'Acid Trip',
    description: 'Discover Sulfuric Acid (H₂SO₄)',
    category: 'discovery',
    xp: 90,
    requiresDiscovery: ['H2SO4'],
    hint: 'Combine Hydrogen and Sulfur',
  },
  {
    id: 'task-bones',
    title: 'Bone Builder',
    description: 'Discover Calcium Phosphate',
    category: 'discovery',
    xp: 100,
    requiresDiscovery: ['Ca3PO4'],
    hint: 'Combine Calcium and Phosphorus',
  },
  {
    id: 'task-5reactions',
    title: 'Reaction Machine',
    description: 'Perform 5 reactions total',
    category: 'streak',
    xp: 120,
    requiresTotalReactions: 5,
  },
];

export function checkTaskCompletion(
  task: ChemTask,
  discoveredIds: Set<string>,
  totalReactions: number,
  lastReactionType?: string,
): boolean {
  if (task.requiresDiscovery) {
    return task.requiresDiscovery.every((id) => discoveredIds.has(id));
  }
  if (task.requiresDiscoveredCount !== undefined) {
    return discoveredIds.size >= task.requiresDiscoveredCount;
  }
  if (task.requiresReactionType && lastReactionType) {
    return lastReactionType === task.requiresReactionType;
  }
  if (task.requiresTotalReactions !== undefined) {
    return totalReactions >= task.requiresTotalReactions;
  }
  return false;
}

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  discovery: 'text-primary border-primary/30 bg-primary/10',
  combination: 'text-accent border-accent/30 bg-accent/10',
  streak: 'text-green-400 border-green-400/30 bg-green-400/10',
  mastery: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
};

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  discovery: 'Discover',
  combination: 'Combine',
  streak: 'Streak',
  mastery: 'Mastery',
};
