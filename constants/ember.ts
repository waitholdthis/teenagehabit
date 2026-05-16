export type EmberTier = 'spark' | 'ember' | 'flame' | 'inferno';

export interface EmberState {
  tier: EmberTier;
  label: string;
  icon: 'sparkles-outline' | 'flame';
  color: string;
  bg: string;
}

export function getEmberState(streak: number): EmberState {
  if (streak < 7)
    return { tier: 'spark',   label: 'day spark',   icon: 'sparkles-outline', color: '#60A5FA', bg: 'rgba(96,165,250,0.14)'  };
  if (streak < 30)
    return { tier: 'ember',   label: 'day ember',   icon: 'flame',            color: '#FBBF24', bg: 'rgba(251,191,36,0.14)'  };
  if (streak < 90)
    return { tier: 'flame',   label: 'day flame',   icon: 'flame',            color: '#FB923C', bg: 'rgba(251,146,60,0.14)'  };
  return   { tier: 'inferno', label: 'day inferno', icon: 'flame',            color: '#F87171', bg: 'rgba(248,113,113,0.14)' };
}

export function getIdentityCopy(streak: number, mood: number | null, progress: number): string {
  if (mood !== null && mood <= 3) {
    if (streak < 7)  return "Low days count too. You showed up.";
    if (streak < 30) return `Day ${streak}. Low days are part of it.`;
    return `Day ${streak}. Even on hard days, you keep going.`;
  }
  if (progress >= 1) return `Day ${streak} complete. That's who you are.`;
  if (streak < 7)  return `Day ${streak}. You're just getting started.`;
  if (streak < 30) return `Day ${streak}. You're building something real.`;
  if (streak < 90) return `Day ${streak}. This is part of who you are now.`;
  return `Day ${streak}. Rare. Keep going.`;
}
