'use client';

/**
 * Player Profile Dialog Component
 * Shows detailed player profile information in a modal
 */

import { usePlayerProfile } from '@/hooks/use-players';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { User, Trophy, TrendingUp, Calendar } from 'lucide-react';

interface PlayerProfileDialogProps {
  playerId: string;
  open: boolean;
  onClose: () => void;
}

export function PlayerProfileDialog({ playerId, open, onClose }: PlayerProfileDialogProps) {
  const { data: profile, isLoading } = usePlayerProfile(playerId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Player Profile</DialogTitle>
          <DialogDescription>
            Career information and recent performances
          </DialogDescription>
        </DialogHeader>

        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full" />
          </div>
        )}

        {!isLoading && profile && (
          <div className="space-y-6">
            {/* Player Header */}
            <div className="flex items-start gap-4">
              {profile.faceImageId && (
                <img
                  src={`http://i.cricketcb.com/stats/img/faceImages/${profile.faceImageId}.jpg`}
                  alt={profile.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="text-2xl font-bold">{profile.name}</h3>
                {profile.nickName && (
                  <p className="text-sm text-muted-foreground">
                    "{profile.nickName}"
                  </p>
                )}
                {profile.intlTeam && (
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="default">{profile.intlTeam}</Badge>
                    {profile.role && <Badge variant="outline">{profile.role}</Badge>}
                  </div>
                )}
              </div>
            </div>

            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {profile.DoB && (
                  <div>
                    <p className="text-xs text-muted-foreground">Date of Birth</p>
                    <p className="font-medium">{profile.DoB}</p>
                  </div>
                )}
                {profile.birthPlace && (
                  <div>
                    <p className="text-xs text-muted-foreground">Birth Place</p>
                    <p className="font-medium">{profile.birthPlace}</p>
                  </div>
                )}
                {profile.bat && (
                  <div>
                    <p className="text-xs text-muted-foreground">Batting Style</p>
                    <p className="font-medium">{profile.bat}</p>
                  </div>
                )}
                {profile.bowl && (
                  <div>
                    <p className="text-xs text-muted-foreground">Bowling Style</p>
                    <p className="font-medium">{profile.bowl}</p>
                  </div>
                )}
                {profile.height && (
                  <div>
                    <p className="text-xs text-muted-foreground">Height</p>
                    <p className="font-medium">{profile.height}</p>
                  </div>
                )}
                {profile.teams && (
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">Teams</p>
                    <p className="font-medium text-sm">{profile.teams}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Rankings */}
            {profile.rankings && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    ICC Rankings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {profile.rankings.bat?.odiRank && (
                      <div className="p-3 rounded-lg bg-primary/10">
                        <p className="text-xs text-muted-foreground mb-1">ODI Batting</p>
                        <p className="text-2xl font-bold text-primary">#{profile.rankings.bat.odiRank}</p>
                      </div>
                    )}
                    {profile.rankings.bat?.testBestRank && (
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-1">Test Best</p>
                        <p className="text-2xl font-bold">#{profile.rankings.bat.testBestRank}</p>
                      </div>
                    )}
                    {profile.rankings.bat?.odiBestRank && (
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-1">ODI Best</p>
                        <p className="text-2xl font-bold">#{profile.rankings.bat.odiBestRank}</p>
                      </div>
                    )}
                    {profile.rankings.bat?.t20BestRank && (
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-1">T20 Best</p>
                        <p className="text-2xl font-bold">#{profile.rankings.bat.t20BestRank}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Batting */}
            {profile.recentBatting && profile.recentBatting.rows && profile.recentBatting.rows.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recent Batting Performances
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Opposition</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Format</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {profile.recentBatting.rows.slice(0, 5).map((row: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{row.values[1]}</TableCell>
                          <TableCell>{row.values[2]}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{row.values[3]}</Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {row.values[4]}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {/* Bio */}
            {profile.bio && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Career Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="prose prose-sm max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{
                      __html: profile.bio.substring(0, 1000) + (profile.bio.length > 1000 ? '...' : ''),
                    }}
                  />
                  {profile.appIndex?.webURL && (
                    <a
                      href={profile.appIndex.webURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline mt-4 inline-block"
                    >
                      Read full bio on Cricbuzz →
                    </a>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {!isLoading && !profile && (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <p>No profile information available for this player</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
