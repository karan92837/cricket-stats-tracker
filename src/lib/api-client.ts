/**
 * API Client for Cricbuzz API (via RapidAPI)
 *
 * This client handles all HTTP requests to the Cricbuzz API.
 * For production use, sign up at RapidAPI and get Cricbuzz API credentials.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_CRICKET_API_URL || 'https://cricbuzz-cricket.p.rapidapi.com';
const API_KEY = process.env.NEXT_PUBLIC_CRICKET_API_KEY || '';
const API_HOST = process.env.NEXT_PUBLIC_CRICKET_API_HOST || 'cricbuzz-cricket.p.rapidapi.com';

export class APIError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: unknown;
  cache?: RequestCache;
}

/**
 * Base fetch wrapper with error handling and authentication
 */
async function fetchAPI<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', headers = {}, body, cache = 'default' } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': API_HOST,
      ...headers,
    },
    cache,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new APIError(
        errorData.message || `HTTP error! status: ${response.status}`,
        response.status,
        errorData.code
      );
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }

    if (error instanceof Error) {
      throw new APIError(error.message);
    }

    throw new APIError('An unknown error occurred');
  }
}

/**
 * API Client with methods for different endpoints
 */
export const apiClient = {
  /**
   * Match-related endpoints
   */
  matches: {
    /**
     * Get list of matches (live, recent, upcoming)
     * @param type - 'live' | 'recent' | 'upcoming'
     */
    getMatches: async (type: 'live' | 'recent' | 'upcoming' = 'live') => {
      return fetchAPI(`/matches/v1/${type}`, { cache: 'no-store' });
    },

    /**
     * Get detailed match information
     * @param matchId - Match ID
     */
    getMatchDetails: async (matchId: string) => {
      return fetchAPI(`/mcenter/v1/${matchId}`, { cache: 'no-store' });
    },

    /**
     * Get match scorecard
     * @param matchId - Match ID
     */
    getScorecard: async (matchId: string) => {
      return fetchAPI(`/mcenter/v1/${matchId}/scard`);
    },

    /**
     * Get live commentary for a match
     * @param matchId - Match ID
     */
    getCommentary: async (matchId: string) => {
      return fetchAPI(`/mcenter/v1/${matchId}/comm`, { cache: 'no-store' });
    },

    /**
     * Get match squads
     * @param matchId - Match ID
     */
    getSquads: async (matchId: string) => {
      return fetchAPI(`/mcenter/v1/${matchId}/team`);
    },
  },

  /**
   * Player-related endpoints
   */
  players: {
    /**
     * Search for players
     * @param query - Search query
     */
    searchPlayers: async (query: string) => {
      return fetchAPI(`/stats/v1/player/search?plrN=${encodeURIComponent(query)}`);
    },

    /**
     * Get player profile and basic info
     * @param playerId - Player ID
     */
    getProfile: async (playerId: string) => {
      return fetchAPI(`/stats/v1/player/${playerId}`);
    },

    /**
     * Get player career statistics
     * @param playerId - Player ID
     */
    getStats: async (playerId: string) => {
      return fetchAPI(`/stats/v1/player/${playerId}/career`);
    },

    /**
     * Get player ranking
     * @param playerId - Player ID
     */
    getRanking: async (playerId: string) => {
      return fetchAPI(`/stats/v1/player/${playerId}/ranking`);
    },
  },

  /**
   * Rankings endpoints
   */
  rankings: {
    /**
     * Get player rankings
     * @param formatType - 'test' | 'odi' | 't20'
     * @param category - 'batsmen' | 'bowlers' | 'allrounders'
     */
    getPlayerRankings: async (
      formatType: 'test' | 'odi' | 't20',
      category: 'batsmen' | 'bowlers' | 'allrounders'
    ) => {
      return fetchAPI(`/stats/v1/rankings/${category}?formatType=${formatType}`);
    },

    /**
     * Get team rankings
     * @param formatType - 'test' | 'odi' | 't20'
     */
    getTeamRankings: async (formatType: 'test' | 'odi' | 't20') => {
      return fetchAPI(`/stats/v1/rankings/teams?formatType=${formatType}`);
    },
  },

  /**
   * Series/Tournament endpoints
   */
  series: {
    /**
     * Get list of series
     * @param type - 'international' | 'league' | 'domestic' | 'women'
     */
    getSeries: async (type: 'international' | 'league' | 'domestic' | 'women' = 'international') => {
      return fetchAPI(`/series/v1/${type}`);
    },

    /**
     * Get series details
     * @param seriesId - Series ID
     */
    getSeriesDetails: async (seriesId: string) => {
      return fetchAPI(`/series/v1/${seriesId}`);
    },

    /**
     * Get matches in a series
     * @param seriesId - Series ID
     */
    getSeriesMatches: async (seriesId: string) => {
      return fetchAPI(`/series/v1/${seriesId}/matches`);
    },

    /**
     * Get series stats
     * @param seriesId - Series ID
     */
    getSeriesStats: async (seriesId: string) => {
      return fetchAPI(`/series/v1/${seriesId}/stats`);
    },
  },

  /**
   * Teams endpoints
   */
  teams: {
    /**
     * Get team details
     * @param teamId - Team ID
     */
    getTeamDetails: async (teamId: string) => {
      return fetchAPI(`/stats/v1/team/${teamId}`);
    },

    /**
     * Get team players/squad
     * @param teamId - Team ID
     */
    getTeamPlayers: async (teamId: string) => {
      return fetchAPI(`/stats/v1/team/${teamId}/players`);
    },
  },

  /**
   * News endpoints
   */
  news: {
    /**
     * Get cricket news
     */
    getNews: async () => {
      return fetchAPI('/news/v1/index');
    },

    /**
     * Get news details
     * @param newsId - News ID
     */
    getNewsDetails: async (newsId: string) => {
      return fetchAPI(`/news/v1/detail/${newsId}`);
    },
  },
};

/**
 * Check if API is configured
 */
export function isAPIConfigured(): boolean {
  return Boolean(API_KEY && API_KEY !== '');
}

/**
 * Get API configuration status
 */
export function getAPIStatus() {
  return {
    configured: isAPIConfigured(),
    baseUrl: API_BASE_URL,
    hasKey: Boolean(API_KEY),
  };
}
