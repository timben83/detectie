export interface Exercise {
  id: string;
  title: string;
  objective: string;
  setup: string;
  steps: string[];
  tips: string;
  difficulty: string;
  duration: string;
}

export enum DetectionLevel {
  LEVEL_1 = 'Level 1',
  LEVEL_2 = 'Level 2',
  LEVEL_3 = 'Level 3',
  LEVEL_4 = 'Level 4',
  LEVEL_5 = 'Level 5',
  ERE_KLASSE = 'Ere-Klasse'
}

export enum DetectionArea {
  INTERIOR = 'Interior',
  EXTERIOR = 'Exterior',
  VEHICLE = 'Vehicles',
  CONTAINERS = 'Containers',
  MYSTERY = 'Mystery Search'
}

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';

export type Language = 'en' | 'nl';
