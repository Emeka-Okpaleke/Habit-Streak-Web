export interface Rank {
  name: string;
  emoji: string;
  color: string;
  next: number | null;
  minPoints: number;
}

export const ranks: Rank[] = [
  { name: "Legend", emoji: "👑", color: "#FFD700", next: null, minPoints: 1000 },
  { name: "Master", emoji: "🏆", color: "#9B59B6", next: 1000, minPoints: 500 },
  { name: "Expert", emoji: "⭐", color: "#3498DB", next: 500, minPoints: 200 },
  { name: "Rising Star", emoji: "🌟", color: "#2ECC71", next: 200, minPoints: 100 },
  { name: "Achiever", emoji: "🎯", color: "#E67E22", next: 100, minPoints: 50 },
  { name: "Beginner", emoji: "🌱", color: "#95A5A6", next: 50, minPoints: 0 },
];

export const getRank = (points: number): Rank => {
  if (points >= 1000) return ranks[0]; // Legend
  if (points >= 500) return ranks[1];  // Master
  if (points >= 200) return ranks[2];  // Expert
  if (points >= 100) return ranks[3];  // Rising Star
  if (points >= 50) return ranks[4];   // Achiever
  return ranks[5];                      // Beginner
};

export const getProgress = (points: number): number => {
  const rank = getRank(points);
  if (rank.next === null) return 1; // Already at max rank
  
  const currentMin = rank.minPoints;
  const nextMin = rank.next;
  const progress = (points - currentMin) / (nextMin - currentMin);
  return Math.min(Math.max(progress, 0), 1);
};

export const MILESTONES = [7, 14, 30, 60, 90];

export const POINTS_PER_CHECKIN = 10;
