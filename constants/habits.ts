import type { Difficulty } from './missions';

export type Pillar = 'health' | 'academic' | 'emotional' | 'social';

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  time: string;
  streak: number;
  completed: boolean;
  difficulty: Difficulty;
  pillar: Pillar;
}

export const INITIAL_HABITS: Habit[] = [
  {
    id: '1',
    name: 'Morning Run',
    icon: 'walk-outline',
    color: '#EF4444',
    time: '7:00 AM',
    streak: 12,
    completed: true,
    difficulty: 'standard',
    pillar: 'health',
  },
  {
    id: '2',
    name: 'Read 30 Min',
    icon: 'book-outline',
    color: '#8B5CF6',
    time: '8:00 AM',
    streak: 7,
    completed: true,
    difficulty: 'quick-win',
    pillar: 'academic',
  },
  {
    id: '3',
    name: 'Drink Water',
    icon: 'water-outline',
    color: '#3B82F6',
    time: 'All day',
    streak: 5,
    completed: true,
    difficulty: 'quick-win',
    pillar: 'health',
  },
  {
    id: '4',
    name: 'Meditate',
    icon: 'leaf-outline',
    color: '#059669',
    time: '12:00 PM',
    streak: 3,
    completed: false,
    difficulty: 'quick-win',
    pillar: 'emotional',
  },
  {
    id: '5',
    name: 'Practice Guitar',
    icon: 'musical-notes-outline',
    color: '#F59E0B',
    time: '4:00 PM',
    streak: 8,
    completed: false,
    difficulty: 'standard',
    pillar: 'social',
  },
  {
    id: '6',
    name: 'Journal',
    icon: 'create-outline',
    color: '#EC4899',
    time: '9:00 PM',
    streak: 15,
    completed: false,
    difficulty: 'boss',
    pillar: 'emotional',
  },
];
