# Elitempire Portfolio — Next.js 16.3.3 App Router

This is a Next.js 16.3.3 project with React 19, Tailwind CSS v4, Turbopack, and heavily Server-Side Rendered (SSR) / React Server Components (RSC) output.

## Key Notes
- **Framework**: Next.js 16.3.3 App Router (`src/app`) with React 19 & Turbopack
- **Rendering**: Heavily Server-Side Rendered (SSR) + React Server Components (RSC) + dynamic metadata & Schema.org JSON-LD
- **Edge Routing**: `src/proxy.ts` (Next.js 16 convention replacing deprecated middleware)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` and `@import "tailwindcss";` in `src/styles/globals.css`
- **Deployment**: Vercel Serverless / Edge Runtime
- **Fonts**: `next/font/google` (`Outfit`, `DM_Sans`, `JetBrains_Mono`) + `next/font/local` (`Canterbury`)
- **Theme**: Centralized design tokens in `src/lib/theme.ts` (Deep Burgundy `#1C0006` / `#800020`, Canterbury serif)
- **i18n**: Custom Google Translate integration via React context
- **MCP**: `next-devtools` MCP server integration enabled
