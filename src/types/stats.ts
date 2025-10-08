/**
 * Statistics and analysis-related TypeScript types
 */

import type { MatchFormat } from './match';

export interface PerformanceTrend {
  date: string;
  matchId: string;
  value: number;
  opponent: string;
  venue?: string;
}

export interface ComparisonData {
  player1: {
    id: string;
    name: string;
    value: number;
  };
  player2: {
    id: string;
    name: string;
    value: number;
  };
  metric: string;
}

export interface PlayerComparison {
  format: MatchFormat;
  batting: {
    matches: ComparisonData;
    runs: ComparisonData;
    average: ComparisonData;
    strikeRate: ComparisonData;
    hundreds: ComparisonData;
    fifties: ComparisonData;
  };
  bowling?: {
    matches: ComparisonData;
    wickets: ComparisonData;
    average: ComparisonData;
    economy: ComparisonData;
    strikeRate: ComparisonData;
  };
}

export interface CareerProgression {
  year: number;
  matches: number;
  runs?: number;
  wickets?: number;
  average?: number;
  strikeRate?: number;
}

export interface VenueStats {
  venue: string;
  matches: number;
  runs: number;
  average: number;
  highestScore: number;
}

export interface OpponentStats {
  opponent: string;
  matches: number;
  runs: number;
  average: number;
  wickets?: number;
}

export interface RecentForm {
  last5Matches: {
    matchId: string;
    opponent: string;
    runs?: number;
    wickets?: number;
    date: string;
  }[];
  average: number;
  totalRuns?: number;
  totalWickets?: number;
}

export interface TeamStats {
  teamId: number;
  teamName: string;
  matches: number;
  wins: number;
  losses: number;
  draws?: number;
  ties?: number;
  noResults?: number;
  winPercentage: number;
}

export interface SeriesStats {
  seriesId: string;
  seriesName: string;
  format: MatchFormat;
  startDate: string;
  endDate: string;
  teams: TeamStats[];
  topRunScorers: {
    playerId: string;
    playerName: string;
    runs: number;
    matches: number;
    average: number;
  }[];
  topWicketTakers: {
    playerId: string;
    playerName: string;
    wickets: number;
    matches: number;
    average: number;
  }[];
}

export interface MatchInsight {
  type: 'milestone' | 'record' | 'performance' | 'prediction';
  title: string;
  description: string;
  timestamp?: string;
  relatedPlayers?: string[];
}
