export interface Reward {
  type: 'costume' | 'stamp';
  id: string;
  name: string;
  emoji: string;
}

export interface Hotplace {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  x: number;
  y: number;
  reward: Reward;
}

export interface CollectionItem {
  id: string;
  name: string;
  emoji: string;
  type: 'costume' | 'stamp';
}

export interface GameState {
  lastLoginDate: string;
  tickets: number;
  checkedIn: Record<string, boolean>;
  costumes: string[];
  stamps: string[];
  equippedCostume: string | null;
}
