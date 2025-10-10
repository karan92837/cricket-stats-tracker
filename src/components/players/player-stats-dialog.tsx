'use client';

/**
 * Player Stats Dialog Component
 * Shows detailed player statistics in a modal
 */

import { usePlayerProfile, usePlayerStats } from '@/hooks/use-players';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Loader2, TrendingUp, Trophy, Target } from 'lucide-react';

interface PlayerStatsDialogProps {
  playerId: string;
  open: boolean;
  onClose: () => void;
}

export function PlayerStatsDialog({ playerId, open, onClose }: PlayerStatsDialogProps) {
  const { data: stats, isLoading } = usePlayerStats(playerId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Player Statistics</DialogTitle>
          <DialogDescription>
            Career statistics across all formats
          </DialogDescription>
        </DialogHeader>

        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full" />
          </div>
        )}

        {!isLoading && stats && (
          <div className="space-y-6">
            {/* Player Info */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">{stats.playerName}</h3>
                <p className="text-sm text-muted-foreground">ID: {stats.playerId}</p>
              </div>
            </div>

            {/* Format Tabs */}
            <Tabs defaultValue="test" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="test">Test</TabsTrigger>
                <TabsTrigger value="odi">ODI</TabsTrigger>
                <TabsTrigger value="t20i">T20I</TabsTrigger>
                <TabsTrigger value="t20">T20</TabsTrigger>
              </TabsList>

              {/* Test Stats */}
              <TabsContent value="test" className="space-y-4">
                {stats.test ? (
                  <FormatStats formatName="Test" formatStats={stats.test} />
                ) : (
                  <NoStatsCard format="Test" />
                )}
              </TabsContent>

              {/* ODI Stats */}
              <TabsContent value="odi" className="space-y-4">
                {stats.odi ? (
                  <FormatStats formatName="ODI" formatStats={stats.odi} />
                ) : (
                  <NoStatsCard format="ODI" />
                )}
              </TabsContent>

              {/* T20I Stats */}
              <TabsContent value="t20i" className="space-y-4">
                {stats.t20i ? (
                  <FormatStats formatName="T20I" formatStats={stats.t20i} />
                ) : (
                  <NoStatsCard format="T20I" />
                )}
              </TabsContent>

              {/* T20 Stats */}
              <TabsContent value="t20" className="space-y-4">
                {stats.t20 ? (
                  <FormatStats formatName="T20" formatStats={stats.t20} />
                ) : (
                  <NoStatsCard format="T20" />
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}

        {!isLoading && !stats && (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <p>No statistics available for this player</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function FormatStats({ formatName, formatStats }: { formatName: string; formatStats: any }) {
  const { batting, bowling, fielding } = formatStats;

  return (
    <div className="space-y-4">
      {/* Batting Stats */}
      {batting && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Batting Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <StatCard label="Matches" value={batting.matches} />
              <StatCard label="Innings" value={batting.innings} />
              <StatCard label="Runs" value={batting.runs} highlight />
              <StatCard label="Average" value={batting.average?.toFixed(2)} highlight />
              <StatCard label="Strike Rate" value={batting.strikeRate?.toFixed(2)} />
              <StatCard label="High Score" value={batting.highestScore} />
              <StatCard label="100s" value={batting.hundreds} />
              <StatCard label="50s" value={batting.fifties} />
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Not Outs</TableHead>
                  <TableHead>Fours</TableHead>
                  <TableHead>Sixes</TableHead>
                  {batting.balls && <TableHead>Balls</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{batting.notOuts}</TableCell>
                  <TableCell>{batting.fours}</TableCell>
                  <TableCell>{batting.sixes}</TableCell>
                  {batting.balls && <TableCell>{batting.balls}</TableCell>}
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Bowling Stats */}
      {bowling && bowling.wickets > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Bowling Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <StatCard label="Matches" value={bowling.matches} />
              <StatCard label="Innings" value={bowling.innings} />
              <StatCard label="Wickets" value={bowling.wickets} highlight />
              <StatCard label="Average" value={bowling.average?.toFixed(2)} highlight />
              <StatCard label="Economy" value={bowling.economy?.toFixed(2)} />
              <StatCard label="Strike Rate" value={bowling.strikeRate?.toFixed(2)} />
              <StatCard label="Best Bowling" value={bowling.bestBowlingInnings} />
              <StatCard label="5 Wickets" value={bowling.fiveWickets} />
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Balls</TableHead>
                  <TableHead>Runs</TableHead>
                  {bowling.fourWickets !== undefined && <TableHead>4 Wickets</TableHead>}
                  {bowling.tenWickets !== undefined && <TableHead>10 Wickets</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{bowling.balls}</TableCell>
                  <TableCell>{bowling.runs}</TableCell>
                  {bowling.fourWickets !== undefined && <TableCell>{bowling.fourWickets}</TableCell>}
                  {bowling.tenWickets !== undefined && <TableCell>{bowling.tenWickets}</TableCell>}
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Fielding Stats */}
      {fielding && (fielding.catches > 0 || fielding.stumpings || fielding.runOuts) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Fielding Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard label="Matches" value={fielding.matches} />
              <StatCard label="Catches" value={fielding.catches} />
              {fielding.stumpings !== undefined && (
                <StatCard label="Stumpings" value={fielding.stumpings} />
              )}
              {fielding.runOuts !== undefined && (
                <StatCard label="Run Outs" value={fielding.runOuts} />
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatCard({ label, value, highlight }: { label: string; value: any; highlight?: boolean }) {
  return (
    <div className={`p-3 rounded-lg ${highlight ? 'bg-primary/10' : 'bg-muted/50'}`}>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={`text-lg font-bold ${highlight ? 'text-primary' : ''}`}>
        {value ?? '-'}
      </p>
    </div>
  );
}

function NoStatsCard({ format }: { format: string }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
        <div className="text-center">
          <p className="text-sm">No {format} statistics available</p>
          <p className="text-xs mt-1">This player may not have played in this format</p>
        </div>
      </CardContent>
    </Card>
  );
}
