/**
 * Match-related TypeScript types for Cricbuzz API
 */

export type MatchFormat = 'test' | 'odi' | 't20' | 't20i' | 'hundred';

export type MatchStatus =
  | 'scheduled'
  | 'live'
  | 'completed'
  | 'abandoned'
  | 'cancelled';

export interface Team {
  id: number;
  name: string;
  shortName: string;
  logo?: string;
}

export interface Score {
  runs: number;
  wickets: number;
  overs: number;
  runRate?: number;
  inningsId?: number;
}

export interface MatchScore {
  teamId: number;
  teamName: string;
  teamShortName: string;
  innings: {
    inningsId: number;
    inningsNumber: number;
    runs: number;
    wickets: number;
    overs: number;
    declared?: boolean;
    followOn?: boolean;
  }[];
}

export interface Match {
  id: string;
  name: string;
  matchType: MatchFormat;
  status: MatchStatus;
  venue: string;
  date: string;
  dateTimeGMT: string;
  teams: Team[];
  score?: MatchScore[];
  matchStarted: boolean;
  matchEnded: boolean;
  teamInfo?: {
    team1: Team;
    team2: Team;
  };
}

export interface LiveMatch extends Match {
  currentStatus: string;
  liveScore: {
    team1Score: Score;
    team2Score: Score;
  };
  recentOvers?: string[];
  commentary?: Commentary[];
}

export interface Commentary {
  id: string;
  overNumber: number;
  ballNumber: number;
  batsmanStriker: string;
  bowlerStriker: string;
  commentary: string;
  timestamp: string;
}

export interface MatchDetails {
  matchId: string;
  matchInfo: Match;
  venue: {
    name: string;
    city: string;
    country: string;
    timezone: string;
  };
  series: {
    id: string;
    name: string;
  };
  tossResults?: {
    tossWinnerTeamId: number;
    tossWinnerChoice: 'bat' | 'bowl';
  };
  result?: {
    resultType: 'win' | 'draw' | 'tie' | 'no-result';
    winningTeam?: string;
    winningMargin?: string;
  };
}

export interface MatchListResponse {
  typeMatches: {
    matchType: string;
    seriesMatches: {
      seriesAdWrapper: {
        seriesId: number;
        seriesName: string;
        matches: Match[];
      };
    }[];
  }[];
}
