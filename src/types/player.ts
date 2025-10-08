/**
 * Player-related TypeScript types for Cricbuzz API
 */

export type PlayerRole = 'batsman' | 'bowler' | 'all-rounder' | 'wicket-keeper';

export type BowlingStyle =
  | 'right-arm-fast'
  | 'left-arm-fast'
  | 'right-arm-medium'
  | 'left-arm-medium'
  | 'right-arm-off-break'
  | 'right-arm-leg-break'
  | 'left-arm-orthodox'
  | 'left-arm-chinaman';

export type BattingStyle = 'right-handed' | 'left-handed';

export interface Player {
  id: string;
  name: string;
  fullName?: string;
  nickName?: string;
  role: PlayerRole;
  battingStyle?: BattingStyle;
  bowlingStyle?: BowlingStyle;
  country: string;
  dateOfBirth?: string;
  image?: string;
  bio?: string;
}

export interface BattingStats {
  matches: number;
  innings: number;
  runs: number;
  highestScore: number;
  average: number;
  strikeRate: number;
  notOuts: number;
  fifties: number;
  hundreds: number;
  doubleHundreds?: number;
  fours: number;
  sixes: number;
  balls?: number;
}

export interface BowlingStats {
  matches: number;
  innings: number;
  balls: number;
  runs: number;
  wickets: number;
  average: number;
  economy: number;
  strikeRate: number;
  bestBowlingInnings: string; // e.g., "5/23"
  bestBowlingMatch?: string; // e.g., "10/74"
  fourWickets?: number;
  fiveWickets: number;
  tenWickets?: number;
}

export interface FieldingStats {
  matches: number;
  catches: number;
  stumpings?: number;
  runOuts?: number;
}

export interface PlayerStats {
  playerId: string;
  playerName: string;
  test?: {
    batting: BattingStats;
    bowling: BowlingStats;
    fielding: FieldingStats;
  };
  odi?: {
    batting: BattingStats;
    bowling: BowlingStats;
    fielding: FieldingStats;
  };
  t20i?: {
    batting: BattingStats;
    bowling: BowlingStats;
    fielding: FieldingStats;
  };
  t20?: {
    batting: BattingStats;
    bowling: BowlingStats;
    fielding: FieldingStats;
  };
}

export interface PlayerProfile {
  player: Player;
  stats: PlayerStats;
  rankings?: {
    test?: {
      batting?: number;
      bowling?: number;
      allrounder?: number;
    };
    odi?: {
      batting?: number;
      bowling?: number;
      allrounder?: number;
    };
    t20i?: {
      batting?: number;
      bowling?: number;
      allrounder?: number;
    };
  };
  recentMatches?: {
    matchId: string;
    matchName: string;
    date: string;
    performance: {
      batting?: {
        runs: number;
        balls: number;
        fours: number;
        sixes: number;
        strikeRate: number;
      };
      bowling?: {
        overs: number;
        runs: number;
        wickets: number;
        economy: number;
      };
    };
  }[];
}

export interface PlayerSearchResult {
  id: string;
  name: string;
  teamName: string;
  role: PlayerRole;
  image?: string;
}
