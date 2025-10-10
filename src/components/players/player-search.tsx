'use client';

/**
 * Player Search Component
 * Allows users to search for cricket players and view their stats
 */

import { useState, useEffect } from 'react';
import { usePlayerSearch } from '@/hooks/use-players';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, User, AlertCircle } from 'lucide-react';
import { PlayerProfileDialog } from './player-profile-dialog';

export function PlayerSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: players, isLoading, error } = usePlayerSearch(debouncedQuery);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">Player Search</h2>
        <p className="text-sm text-muted-foreground">
          Search for cricket players to view their career statistics
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for players... (e.g., Virat Kohli, Steve Smith)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Search Results */}
      {searchQuery.length > 0 && (
        <div className="space-y-4">
          {isLoading && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2 mt-2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-3 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {error && (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="flex flex-col items-center gap-2 text-center">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                  <p className="text-sm font-medium">Failed to search players</p>
                  <p className="text-xs text-muted-foreground">
                    {error instanceof Error ? error.message : 'Please try again'}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {!isLoading && !error && players && (
            <>
              {(() => {
                // Extract player array from API response
                const playerList = (players as any)?.player || [];

                if (playerList.length === 0) {
                  return (
                    <Card>
                      <CardContent className="flex items-center justify-center py-8">
                        <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                          <User className="h-8 w-8" />
                          <p className="text-sm">No players found for "{debouncedQuery}"</p>
                          <p className="text-xs">Try searching with a different name</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                }

                return (
                  <>
                    <div className="text-sm text-muted-foreground">
                      Found {playerList.length} player{playerList.length !== 1 ? 's' : ''}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {playerList.map((player: any) => (
                        <Card
                          key={player.id}
                          className="hover:shadow-lg transition-shadow cursor-pointer"
                          onClick={() => setSelectedPlayerId(player.id)}
                        >
                          <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                              <User className="h-4 w-4" />
                              {player.name}
                            </CardTitle>
                            {player.teamName && (
                              <CardDescription className="text-xs">
                                {player.teamName}
                              </CardDescription>
                            )}
                          </CardHeader>
                          <CardContent>
                            {player.dob && (
                              <p className="text-xs text-muted-foreground">
                                Born: {new Date(player.dob).toLocaleDateString()}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                );
              })()}
            </>
          )}
        </div>
      )}

      {searchQuery.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
              <Search className="h-12 w-12" />
              <p className="text-sm font-medium">Start typing to search for players</p>
              <p className="text-xs">Search by player name to view their statistics</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Player Profile Dialog */}
      {selectedPlayerId && (
        <PlayerProfileDialog
          playerId={selectedPlayerId}
          open={Boolean(selectedPlayerId)}
          onClose={() => setSelectedPlayerId(null)}
        />
      )}
    </div>
  );
}
