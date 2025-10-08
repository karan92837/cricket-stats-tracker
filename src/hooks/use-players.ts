'use client';

/**
 * Custom React Query hooks for player data
 */

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { PlayerProfile, PlayerStats, PlayerSearchResult } from '@/types/player';

/**
 * Hook to search for players
 */
export function usePlayerSearch(query: string) {
  return useQuery<PlayerSearchResult[]>({
    queryKey: ['players', 'search', query],
    queryFn: () => apiClient.players.searchPlayers(query),
    enabled: query.length >= 2, // Only search if query is at least 2 characters
    // Cache search results for 30 minutes
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Hook to fetch player profile
 */
export function usePlayerProfile(playerId: string) {
  return useQuery<PlayerProfile>({
    queryKey: ['player', playerId, 'profile'],
    queryFn: () => apiClient.players.getProfile(playerId),
    enabled: Boolean(playerId),
    // Player profile doesn't change often
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
  });
}

/**
 * Hook to fetch player statistics
 */
export function usePlayerStats(playerId: string) {
  return useQuery<PlayerStats>({
    queryKey: ['player', playerId, 'stats'],
    queryFn: () => apiClient.players.getStats(playerId),
    enabled: Boolean(playerId),
    // Stats update after matches
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}

/**
 * Hook to fetch player ranking
 */
export function usePlayerRanking(playerId: string) {
  return useQuery({
    queryKey: ['player', playerId, 'ranking'],
    queryFn: () => apiClient.players.getRanking(playerId),
    enabled: Boolean(playerId),
    // Rankings update weekly
    staleTime: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}
