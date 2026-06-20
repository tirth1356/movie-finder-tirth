# FlixDiscover
deployed-> https://movie-finder-tirth.vercel.app/
A  Movie Discovery App built with Next.js, fetching live data from the TMDB API.
assignment for- flowlaunch

## Features

- Browse popular movies in a responsive grid
- Search by title with debounced live results
- Filter by genre, release year, and language
- Sort by Trending, Top Rated, or New Releases
- Favorites list with red heart badges
- Watch Later watchlist
- Recently Viewed history (localStorage)
- Movie detail modal with "More Like This" section
- Serverless API proxy — TMDB key never exposed client-side

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/tirth1356/movie-finder-tirth.git
cd movie-finder-tirth
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example file and add your TMDB API key:

```bash
cp .env.example .env.local
```

Get a free API key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push the repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add the environment variable in Vercel Dashboard:
   - **Key:** `TMDB_API_KEY`
   - **Value:** your TMDB API key
4. Click **Deploy**

> **Note:** The API key is kept server-side only via the `/api/tmdb` serverless route — it is never bundled into client JavaScript.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **API:** [The Movie Database (TMDB)](https://www.themoviedb.org/)
- **Storage:** localStorage (favorites, watchlist, recently viewed)
