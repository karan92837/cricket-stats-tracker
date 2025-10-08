# Cricket Stats Dashboard & Match Tracker

A modern, real-time cricket analytics platform built with Next.js 15, TypeScript, and cutting-edge web technologies. Track live matches, analyze player statistics, and visualize cricket data with beautiful, interactive charts.

## Features

### Current
- Modern UI built with shadcn/ui components
- Responsive design with Tailwind CSS
- TypeScript for type-safe development
- Optimized with Next.js 15 App Router

### Planned
- **Live Match Tracking**: Real-time scores and match updates
- **Player Analytics**: Comprehensive statistics including batting averages, strike rates, bowling economy
- **Interactive Visualizations**: Charts and graphs powered by Recharts
- **Player Comparisons**: Compare performance across Test, ODI, and T20 formats
- **Match Insights**: AI-generated summaries and analysis
- **Historical Data**: Deep-dive into cricket history and records

## Tech Stack

### Frontend Framework
- **[Next.js 15](https://nextjs.org/)** - React framework with App Router, Server Components, and streaming
- **[React 19](https://react.dev/)** - Latest React with improved concurrent rendering
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript for better DX

### Styling & UI
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - High-quality, accessible component library
- **[Lucide Icons](https://lucide.dev/)** - Beautiful, consistent icon set

### Data Management
- **[TanStack Query](https://tanstack.com/query/latest)** - Powerful async state management
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight global state management
- **[Recharts](https://recharts.org/)** - Composable charting library for React

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cricket-stats-tracker.git
   cd cricket-stats-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   # Cricket API Configuration
   NEXT_PUBLIC_CRICKET_API_KEY=your_api_key_here
   NEXT_PUBLIC_CRICKET_API_URL=https://api.cricketdata.org
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
cricket-stats-tracker/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles & CSS variables
│   ├── components/            # React components
│   │   └── ui/               # shadcn/ui components (Button, Card, Table, Tabs)
│   ├── lib/                  # Utilities and helpers
│   │   └── utils.ts          # Common utility functions
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets (images, fonts)
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── components.json          # shadcn/ui configuration
├── CLAUDE.md               # Detailed project documentation
└── README.md               # This file
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Development Guide

### Adding New Components

1. **shadcn/ui components**
   ```bash
   npx shadcn@latest add [component-name]
   ```

2. **Custom components**
   - Place in `src/components/`
   - Create category folders (e.g., `charts/`, `players/`, `matches/`)

### API Integration

This project uses TanStack Query for data fetching. Example:

```typescript
import { useQuery } from '@tanstack/react-query';

function MatchScores() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['matches', 'live'],
    queryFn: fetchLiveMatches,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading matches</div>;

  return <div>{/* Render match data */}</div>;
}
```

### Styling Guidelines

- Use Tailwind utility classes for styling
- Follow mobile-first responsive design
- Use shadcn/ui components as base for custom components
- Keep custom CSS minimal (use `globals.css` only when necessary)

### Type Safety

- Define types in `src/types/`
- Create separate files for different domains (e.g., `player.ts`, `match.ts`)
- Avoid using `any` - use `unknown` if type is truly unknown

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This is a standard Next.js app and can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Docker container

## Roadmap

### Phase 1: Foundation ✅
- [x] Project setup with Next.js 15
- [x] Configure TypeScript and Tailwind CSS
- [x] Install shadcn/ui components
- [x] Set up TanStack Query and Zustand
- [x] Create project documentation

### Phase 2: Core Features (In Progress)
- [ ] Integrate cricket API
- [ ] Build live match tracker
- [ ] Create player search and profile pages
- [ ] Implement basic statistics displays

### Phase 3: Analytics & Visualizations
- [ ] Add interactive charts (Recharts)
- [ ] Player performance trends
- [ ] Head-to-head comparisons
- [ ] Format-wise analytics

### Phase 4: Advanced Features
- [ ] Match predictions
- [ ] Historical records explorer
- [ ] Team analytics
- [ ] Export functionality (PDF/CSV)
- [ ] Dark mode toggle

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Cricket data provided by [Cricket API Provider]
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Built with [Next.js](https://nextjs.org/)

## Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the [CLAUDE.md](./CLAUDE.md) for detailed documentation
- Review Next.js documentation at [nextjs.org](https://nextjs.org)

---

**Built with ❤️ for cricket fans worldwide**
