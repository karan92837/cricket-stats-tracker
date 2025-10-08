'use client';

/**
 * Custom React Query hooks for match data
 */

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Match, MatchDetails, MatchListResponse } from '@/types/match';

/**
 * Hook to fetch live, recent, or upcoming matches
 */
export function useMatches(type: 'live' | 'recent' | 'upcoming' = 'live') {
  return useQuery<MatchListResponse>({
    queryKey: ['matches', type],
    queryFn: () => apiClient.matches.getMatches(type),
    // Refetch live matches every 30 seconds
    refetchInterval: type === 'live' ? 30000 : false,
    // Keep previous data while fetching new data
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to fetch match details
 */
export function useMatchDetails(matchId: string) {
  return useQuery<MatchDetails>({
    queryKey: ['match', matchId],
    queryFn: () => apiClient.matches.getMatchDetails(matchId),
    enabled: Boolean(matchId),
    // Refetch every minute for live updates
    refetchInterval: 60000,
  });
}

/**
 * Hook to fetch match scorecard
 */
export function useScorecard(matchId: string) {
  return useQuery({
    queryKey: ['scorecard', matchId],
    queryFn: () => apiClient.matches.getScorecard(matchId),
    enabled: Boolean(matchId),
    // Refetch every minute
    refetchInterval: 60000,
  });
}

/**
 * Hook to fetch live match commentary
 */
export function useCommentary(matchId: string) {
  return useQuery({
    queryKey: ['commentary', matchId],
    queryFn: () => apiClient.matches.getCommentary(matchId),
    enabled: Boolean(matchId),
    // Refetch every 15 seconds for live commentary
    refetchInterval: 15000,
  });
}

/**
 * Hook to fetch match squads
 */
export function useSquads(matchId: string) {
  return useQuery({
    queryKey: ['squads', matchId],
    queryFn: () => apiClient.matches.getSquads(matchId),
    enabled: Boolean(matchId),
    // Squads don't change often
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}
