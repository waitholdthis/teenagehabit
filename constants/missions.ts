export type Difficulty = 'quick-win' | 'standard' | 'boss';

export interface Mission {
  id: string;
  name: string;
  subject: string;
  subjectColor: string;
  dueDate: string;
  difficulty: Difficulty;
  completed: boolean;
}

export const MISSIONS: Mission[] = [
  {
    id: 'm1',
    name: 'Math Test — Chapter 7',
    subject: 'Math',
    subjectColor: '#3B82F6',
    dueDate: '2026-05-18',
    difficulty: 'boss',
    completed: false,
  },
  {
    id: 'm2',
    name: 'English Essay Outline',
    subject: 'English',
    subjectColor: '#8B5CF6',
    dueDate: '2026-05-16',
    difficulty: 'standard',
    completed: true,
  },
  {
    id: 'm3',
    name: 'Bio Lab Report',
    subject: 'Biology',
    subjectColor: '#059669',
    dueDate: '2026-05-22',
    difficulty: 'boss',
    completed: false,
  },
  {
    id: 'm4',
    name: 'History Reading — Ch. 12',
    subject: 'History',
    subjectColor: '#F59E0B',
    dueDate: '2026-05-17',
    difficulty: 'quick-win',
    completed: false,
  },
  {
    id: 'm5',
    name: 'Spanish Vocab Quiz',
    subject: 'Spanish',
    subjectColor: '#EC4899',
    dueDate: '2026-05-20',
    difficulty: 'quick-win',
    completed: false,
  },
  {
    id: 'm6',
    name: 'Physics Problem Set',
    subject: 'Physics',
    subjectColor: '#0EA5E9',
    dueDate: '2026-05-21',
    difficulty: 'standard',
    completed: false,
  },
];

export function getDueLabel(dueDate: string): { text: string; urgent: boolean } {
  const due = new Date(dueDate);
  const today = new Date('2026-05-16');
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff < 0)  return { text: 'Overdue',       urgent: true };
  if (diff === 0) return { text: 'Due today',     urgent: true };
  if (diff === 1) return { text: 'Due tomorrow',  urgent: true };
  return              { text: `Due in ${diff}d`,  urgent: false };
}
