# FlixDiscover

> **Live Demo →** https://movie-finder-tirth.vercel.app/

## Assignment – FlowLaunch Full‑Stack Intern

*Build a modern, responsive movie‑discovery web app using the TMDB API. The project demonstrates proficiency with Next.js (App Router), server‑less API routes, Tailwind CSS, and client‑side state management (favorites, watch‑later, recent history).*
assignment for flowlaunch fs intern
---

## Features

### 🎬 Browse & Discover
- **Popular Movies Grid** – Loads a Netflix‑style responsive grid of currently popular movies pulled live from the TMDB API. Grid adapts seamlessly from mobile to desktop.

### 🔍 Search
- **Live Search with Debounce** – As you type, results update automatically without hammering the API. Debouncing ensures smooth performance by waiting for the user to stop typing before firing a request.

### 🎛️ Filters & Sorting
- **Filter by Genre** – Choose from any TMDB genre (Action, Comedy, Horror, etc.) to narrow down results.
- **Filter by Release Year** – Pinpoint movies from a specific year.
- **Filter by Language** – Browse by original spoken language (English, Hindi, etc.).
- **Sort Options** – Quickly switch between Trending, Top Rated, and New Releases.

### ❤️ Favorites
- Mark any movie as a favourite with one click. Favourited movies are highlighted with a red heart badge on the card. Your list persists across sessions via `localStorage`.

### 🕓 Watch Later
- Save movies to a Watch Later list (yellow bookmark icon). Like favourites, this list is stored in `localStorage` and survives page refreshes.

### 🕵️ Recently Viewed
- Automatically tracks movies you've opened in the detail modal. Your viewing history is stored locally so you can quickly revisit what you've seen.

### 🗃️ Movie Detail Modal
- Click any movie card to open a full‑detail overlay showing the backdrop image, poster, match percentage, release year, runtime, genres, and full overview.
- Includes a **More Like This** section that fetches similar or recommended movies from TMDB and displays them as clickable thumbnails.

### 🔒 Secure API Proxy
- All TMDB requests are routed through a server‑less Next.js route (`/api/tmdb`). The API key lives in an environment variable and is **never exposed** to the browser or bundled into client JavaScript.

### ⚡ Performance
- Images are served via the Next.js `<Image>` component with correct `sizes` hints for every breakpoint, ensuring the browser downloads the smallest adequate image.
- API responses are cached with `s-maxage` headers to reduce redundant TMDB calls.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) · TypeScript |
| Styling | Tailwind CSS v4 |
| Data Source | TMDB REST API |
| API Layer | Next.js Server‑less Route (`/api/tmdb`) |
| State & Storage | React Hooks + `localStorage` |
| Image Optimisation | Next.js `<Image>` with responsive `sizes` |
| Deployment | Vercel |

---

## File Structure

```
movie-finder-tirth/
├── .env.local                  # TMDB_API_KEY (not committed)
├── next.config.ts              # Image remote patterns & Next.js config
├── next.config.js              # JS copy for Vercel framework detection
├── vercel.json                 # Vercel build & route settings
├── package.json
├── tsconfig.json
│
├── public/
│   ├── next.svg
│   └── vercel.svg
│
└── src/
    ├── app/
    │   ├── layout.tsx          # Root layout (fonts, metadata)
    │   ├── page.tsx            # Main page – state, filters, search, pagination
    │   ├── globals.css         # Global Tailwind base styles
    │   └── api/
    │       └── tmdb/
    │           └── route.ts    # Server‑less TMDB proxy (GET)
    │
    ├── components/
    │   ├── Navbar.tsx          # Search bar + navigation
    │   ├── MovieGrid.tsx       # Responsive grid wrapper
    │   ├── MovieCard.tsx       # Individual movie card with hover actions
    │   ├── MovieModal.tsx      # Detail overlay + similar movies
    │   ├── PaginationControls.tsx
    │   ├── EmptyState.tsx
    │   ├── LoadingState.tsx
    │   ├── ErrorState.tsx
    │   └── Footer.tsx
    │
    └── utils/
        └── tmdb.ts             # Typed TMDB helpers + custom pagination
```

---

*Explore the live app at https://movie-finder-tirth.vercel.app/*
