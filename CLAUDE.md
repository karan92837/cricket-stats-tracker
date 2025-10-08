# Cricket Stats Dashboard & Match Tracker

## Project Purpose

This is a comprehensive cricket analytics tool designed to provide real-time insights into cricket matches, player performance, and statistical analysis. The application serves cricket enthusiasts, analysts, and fans who want to dive deep into cricket data with modern, interactive visualizations.

## Project Goals

- **Live Match Tracking**: Fetch and display live/recent match data from cricket APIs
- **Player Analytics**: Deep-dive analysis of player statistics including batting averages, strike rates, bowling economy, and more
- **Match Summaries**: Generate intelligent match summaries and insights
- **Player Comparisons**: Compare players across different formats (Test, ODI, T20)
- **Data Visualization**: Interactive charts and graphs for better data comprehension
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile devices

## Tech Stack

### Core Framework
- **Next.js 15 (App Router)**: Latest Next.js with server components, streaming, and improved performance
- **TypeScript**: Type-safe development for better code quality and developer experience
- **React 19**: Latest React features with improved concurrent rendering

### Styling & UI
- **Tailwind CSS v4**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: High-quality, accessible, and customizable component library built on Radix UI
- **Lucide Icons**: Beautiful, consistent icon set

### Data & State Management
- **TanStack Query (React Query)**: Powerful data fetching, caching, and synchronization
- **Zustand**: Lightweight state management for global app state
- **Recharts**: Composable charting library built on React components

### Why This Stack?

1. **Next.js 15**: Provides excellent developer experience, built-in optimizations, and server-side rendering for SEO
2. **TypeScript**: Catches errors early, improves code maintainability, and provides excellent IDE support
3. **Tailwind CSS**: Rapid prototyping, consistent design system, and minimal CSS bundle size
4. **shadcn/ui**: Copy-paste components we own, highly customizable, accessible by default
5. **TanStack Query**: Simplifies API data fetching with automatic caching, background refetching, and error handling
6. **Recharts**: React-native charting with excellent TypeScript support and customization options
7. **Zustand**: Simple, fast state management without boilerplate

## Project Structure

```
cricket-stats-tracker/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── charts/           # Chart components (to be created)
│   │   ├── players/          # Player-related components (to be created)
│   │   └── matches/          # Match-related components (to be created)
│   ├── lib/                  # Utilities and helpers
│   │   ├── utils.ts          # Common utility functions
│   │   ├── api.ts            # API client (to be created)
│   │   └── constants.ts      # App constants (to be created)
│   └── types/                # TypeScript type definitions
│       ├── player.ts         # Player types (to be created)
│       ├── match.ts          # Match types (to be created)
│       └── stats.ts          # Statistics types (to be created)
├── public/                   # Static assets
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration (v4)
├── components.json          # shadcn/ui configuration
└── README.md               # Project documentation
```

## Key Features (Planned)

### Phase 1: Foundation
- [ ] Set up API integration with cricket data provider
- [ ] Create basic layout and navigation
- [ ] Implement live match scores display
- [ ] Build player search functionality

### Phase 2: Analytics
- [ ] Player statistics dashboard
- [ ] Batting/bowling performance charts
- [ ] Career progression visualizations
- [ ] Format-wise comparisons (Test/ODI/T20)

### Phase 3: Advanced Features
- [ ] Match predictions and insights
- [ ] Head-to-head player comparisons
- [ ] Team performance analytics
- [ ] Historical data analysis
- [ ] Export data as PDF/CSV

## Development Guidelines

### Code Style
- Use functional components with TypeScript
- Prefer server components by default (add 'use client' only when needed)
- Follow React hooks best practices
- Use descriptive variable and function names
- Add JSDoc comments for complex functions

### Component Organization
- Keep components small and focused (Single Responsibility Principle)
- Extract reusable logic into custom hooks
- Use composition over prop drilling
- Separate business logic from presentation

### API Integration
- Use TanStack Query for all API calls
- Implement proper error handling and loading states
- Cache data appropriately to reduce API calls
- Handle rate limiting gracefully

### Styling Guidelines
- Use Tailwind utility classes
- Keep custom CSS minimal
- Follow mobile-first responsive design
- Maintain consistent spacing and typography
- Use shadcn/ui components as base for custom components

### Type Safety
- Define all API response types
- Avoid using `any` type
- Use proper TypeScript generics
- Leverage type inference when possible

### Performance
- Optimize images with Next.js Image component
- Implement code splitting for large components
- Use React.memo for expensive components
- Leverage server components for better initial load

### Testing (Future)
- Write unit tests for utility functions
- Add integration tests for critical user flows
- Test responsive behavior across devices

## Environment Variables (To Be Configured)

```env
# Cricket API Configuration
NEXT_PUBLIC_CRICKET_API_KEY=your_api_key
NEXT_PUBLIC_CRICKET_API_URL=https://api.cricketdata.org

# Optional Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## Development Workflow

1. **Start Development Server**: `npm run dev`
2. **Build for Production**: `npm run build`
3. **Run Production Server**: `npm start`
4. **Lint Code**: `npm run lint`

## Contributing

When working on this project:
1. Create feature branches from `main`
2. Write clear, descriptive commit messages
3. Ensure TypeScript has no errors
4. Test features across different screen sizes
5. Update documentation for new features

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Recharts Documentation](https://recharts.org/)

---

**Last Updated**: October 2025
**Maintainer**: Development Team
**Status**: Initial Setup Complete
