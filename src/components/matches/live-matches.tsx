'use client';

/**
 * Live Matches Component
 * Displays live cricket matches with scores
 */

import { useMatches } from '@/hooks/use-matches';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, AlertCircle } from 'lucide-react';

export function LiveMatches() {
  const { data, isLoading, error, isError } = useMatches('live');

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading live matches...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center gap-2 text-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <p className="text-sm font-medium">Failed to load matches</p>
            <p className="text-xs text-muted-foreground">
              {error instanceof Error ? error.message : 'Please check your API configuration'}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Handle case where API is not configured
  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Cricket Stats Dashboard</CardTitle>
          <CardDescription>
            To start viewing live matches, please configure your Cricbuzz API credentials.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-dashed p-6">
            <h3 className="font-semibold mb-2">Setup Instructions:</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Sign up at RapidAPI (https://rapidapi.com)</li>
              <li>Subscribe to the Cricbuzz Cricket API</li>
              <li>Copy your API key from the RapidAPI dashboard</li>
              <li>Create a <code className="bg-muted px-1 py-0.5 rounded">.env.local</code> file in the project root</li>
              <li>Add your credentials (see <code className="bg-muted px-1 py-0.5 rounded">.env.example</code>)</li>
              <li>Restart the development server</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Extract matches from the response
  const matches = data.typeMatches?.flatMap(
    (typeMatch) =>
      typeMatch.seriesMatches?.flatMap(
        (seriesMatch) => seriesMatch.seriesAdWrapper?.matches || []
      ) || []
  ) || [];

  if (matches.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Live Matches</CardTitle>
          <CardDescription>No live matches at the moment</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          Check back later for live cricket action!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Live Matches</h2>
        <Badge variant="destructive" className="animate-pulse">
          LIVE
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((match: any, index) => {
          const { matchInfo, matchScore } = match;
          const team1Score = matchScore?.team1Score?.inngs1;
          const team2Score = matchScore?.team2Score?.inngs1;

          return (
            <Card key={matchInfo?.matchId || `match-${index}`} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base line-clamp-2">
                    {matchInfo?.seriesName || 'Match'}
                  </CardTitle>
                  {matchInfo?.matchFormat && (
                    <Badge variant="outline" className="ml-2 shrink-0">
                      {matchInfo.matchFormat}
                    </Badge>
                  )}
                </div>
                <CardDescription className="text-xs">
                  {matchInfo?.matchDesc || ''}
                </CardDescription>
                {matchInfo?.venueInfo && (
                  <CardDescription className="text-xs line-clamp-1">
                    📍 {matchInfo.venueInfo.ground}, {matchInfo.venueInfo.city}
                  </CardDescription>
                )}
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{matchInfo?.team1?.teamSName || 'TBD'}</span>
                    {team1Score && (
                      <span className="text-sm font-semibold">
                        {team1Score.runs}/{team1Score.wickets}
                        {team1Score.overs && (
                          <span className="text-muted-foreground ml-1">
                            ({team1Score.overs})
                          </span>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-medium">{matchInfo?.team2?.teamSName || 'TBD'}</span>
                    {team2Score && (
                      <span className="text-sm font-semibold">
                        {team2Score.runs}/{team2Score.wickets}
                        {team2Score.overs && (
                          <span className="text-muted-foreground ml-1">
                            ({team2Score.overs})
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {matchInfo?.status && (
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {matchInfo.status}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
