'use client';

/**
 * Custom React Query hooks for rankings and series data
 */

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

/**
 * Hook to fetch player rankings
 */
export function usePlayerRankings(
  formatType: 'test' | 'odi' | 't20',
  category: 'batsmen' | 'bowlers' | 'allrounders'
) {
  return useQuery({
    queryKey: ['rankings', 'players', formatType, category],
    queryFn: () => apiClient.rankings.getPlayerRankings(formatType, category),
    // Rankings update weekly
    staleTime: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

/**
 * Hook to fetch team rankings
 */
export function useTeamRankings(formatType: 'test' | 'odi' | 't20') {
  return useQuery({
    queryKey: ['rankings', 'teams', formatType],
    queryFn: () => apiClient.rankings.getTeamRankings(formatType),
    // Rankings update after series
    staleTime: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

/**
 * Hook to fetch series list
 */
export function useSeries(
  type: 'international' | 'league' | 'domestic' | 'women' = 'international'
) {
  return useQuery({
    queryKey: ['series', type],
    queryFn: () => apiClient.series.getSeries(type),
    // Series list updates daily
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
  });
}

/**
 * Hook to fetch series details
 */
export function useSeriesDetails(seriesId: string) {
  return useQuery({
    queryKey: ['series', seriesId, 'details'],
    queryFn: () => apiClient.series.getSeriesDetails(seriesId),
    enabled: Boolean(seriesId),
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}

/**
 * Hook to fetch series matches
 */
export function useSeriesMatches(seriesId: string) {
  return useQuery({
    queryKey: ['series', seriesId, 'matches'],
    queryFn: () => apiClient.series.getSeriesMatches(seriesId),
    enabled: Boolean(seriesId),
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}

/**
 * Hook to fetch series statistics
 */
export function useSeriesStats(seriesId: string) {
  return useQuery({
    queryKey: ['series', seriesId, 'stats'],
    queryFn: () => apiClient.series.getSeriesStats(seriesId),
    enabled: Boolean(seriesId),
    // Stats update after each match
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}
