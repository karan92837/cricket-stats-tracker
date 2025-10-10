import { LiveMatches } from '@/components/matches/live-matches';
import { PlayerSearch } from '@/components/players/player-search';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold tracking-tight">
              Cricket Stats Dashboard
            </h1>
            <p className="text-muted-foreground">
              Live scores, player analytics, and cricket insights
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Live Matches Section */}
        <LiveMatches />

        {/* Divider */}
        <div className="border-t" />

        {/* Player Search Section */}
        <PlayerSearch />
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              Powered by Cricbuzz API via RapidAPI
            </p>
            <p>
              Built with Next.js, TypeScript, and TanStack Query
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
