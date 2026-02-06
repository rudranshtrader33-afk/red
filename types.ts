
export type MarketType = 'Forex' | 'Crypto' | 'Stocks' | 'Binary' | 'Indices';
export type TradeResult = 'Win' | 'Loss' | 'Breakeven';
export type Direction = 'Buy' | 'Sell';

export interface Trade {
  id: string;
  date: string;
  market: MarketType;
  pair: string;
  direction: Direction;
  session: string;
  result: TradeResult;
  pnl: number;
  risk: number;
  rr: number;
  emotionsBefore: string;
  emotionsAfter: string;
  improvementNotes: string;
  rulesFollowed: boolean;
  notes: string;
  screenshot?: string;
  strategyId?: string; // Links trade to a specific strategy
}

export interface StrategyTrade {
  id: string;
  result: 'Win' | 'Loss';
  pnl: number;
  date: string;
  notes?: string;
  screenshot?: string;
}

export interface Strategy {
  id: string;
  name: string;
  market?: MarketType;
  timeframe?: string;
  session?: string;
  expectedRR?: number;
  rules?: string;
  entryConditions?: string;
  exitConditions?: string;
  mistakeNotes?: string;
  improvementNotes?: string;
  screenshot?: string;
  status?: 'Active' | 'Paused';
  createdAt?: string;
  initialBalance?: number;
  trades?: StrategyTrade[];
}

export interface AccessKey {
  id: string;
  key: string;
  email: string;
  type: 'paid' | 'trial';
  createdAt: string;
  expiryDate?: string;
  deviceId?: string;
  isActive: boolean;
}

export interface DailyReflection {
  id: string;
  date: string;
  traded: boolean;
  tradeCount: number;
  result: 'Profit' | 'Loss' | 'Break Even';
  emotions: string;
  mistake: string;
  lesson: string;
  disciplineScore: number;
  createdAt: string;
}

// SOLO LEVELING TYPES
export type SoloLevel = 1 | 2 | 3 | 4 | 5;
export type DisciplineRank = 'Rank E: Novice' | 'Rank D: Consistent' | 'Rank C: Professional' | 'Rank B: Elite' | 'Rank A: Sovereign';

export interface DailyQuests {
  journalCompleted: boolean;
  checklistFollowed: boolean;
  reportSubmitted: boolean;
  rulesAdhered: boolean;
  emotionsCalm: boolean;
  noOvertrading: boolean;
}

export interface SoloLevelingStatus {
  level: SoloLevel;
  exp: number;
  rank: DisciplineRank;
  isLocked: boolean;
  disciplinedDays: number;
  lastUpdate: string; // ISO Date
  dailyQuests: DailyQuests;
  punishmentActive: boolean;
}

export interface PunishmentSubmission {
  strategyName: string;
  timeframe: string;
  marketType: string;
  tradesTested: number;
  winRate: number;
  lessons: string;
  screenshot: string;
  timestamp: string;
}

// FIX: Added missing Task interface for Tasks.tsx
export interface Task {
  id: string;
  title: string;
  points: number;
  completed: boolean;
}

// FIX: Added missing ChallengeType and WeeklyChallenge for WeeklyChallenges.tsx
export type ChallengeType = 'journal_consistency' | 'emotional_control' | 'risk_management' | 'trade_limit' | 'report_consistency';

export interface WeeklyChallenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  targetValue: number;
  currentValue: number;
  progress: number;
  startDate: string;
  endDate: string;
  rules: string[];
  status: 'Active' | 'Completed' | 'Failed';
}

// FIX: Added missing BlueprintTimeframe and BlueprintTask for Blueprints.tsx
export type BlueprintTimeframe = 'Daily' | 'Weekly' | 'Monthly';

export interface BlueprintTask {
  id: string;
  title: string;
  timeframe: BlueprintTimeframe;
  completed: boolean;
  createdAt: string;
}
