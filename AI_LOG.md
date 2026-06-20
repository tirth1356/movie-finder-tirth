# AI Tools and Prompts Log

## 1. Tools Used
- **Antigravity AI (Gemini 3.1 Pro):** Built the architecture, pagination logic, API queries, React components, and handled CSS UI/UX styling.
- **Claude 3.5 Sonnet:** Drafted my initial prompts by breaking down the complex PDF spec into an actionable checklist for the coding agent.

## 2. Best Prompts
**Prompt 1 (Initial Assignment Spec):**
> "Build a Movie Discovery App in Next.js using the TMDB API. It must include a responsive movie grid, search functionality, and favorites stored in localStorage. The strict non-negotiable requirement is pagination: it MUST show exactly 12 movies per page with manual Next/Previous buttons, handling edge cases like page 1 boundaries. Do not use infinite scroll."

**Why it worked:**
It clearly established the boundaries of the internship assignment right away. By explicitly stating the "exactly 12 movies" constraint in the very first prompt, the AI built the entire pagination architecture around this strict rule instead of defaulting to a standard 20-item layout.

**Prompt 2 (Used for Pagination):**
> "Write a custom pagination utility in tmdb.ts. TMDB gives 20 items per page natively, but I need EXACTLY 12 items per page for the UI. You must stitch multiple API pages and slice the array."

**Why it worked:**
It clearly stated the math problem to the AI instead of just saying "make it 12 per page" which usually results in an infinite scroll or broken API queries.

**Prompt 3 (Used for Advanced Features & Netflix UI Redesign):**
> "Add a Navbar component to filter movies by year, language, and category using the /discover/movie TMDB endpoint. Then completely restyle the app to look exactly like Netflix with a deep dark #141414 background, crisp white typography, #E50914 red accents, and smooth horizontal expansion hover states on the movie cards."

**Why it worked:**
It combined complex API feature additions with exact UI tokens. Providing precise hex codes and mimicking an established design system like Netflix prevented the AI from creating an awkward "developer-designed" UI.

**Prompt 4 (Used for High-Impact Polish Features):**
> "Add sorting controls (Popularity, Rating, Release Date) via sort_by parameter in tmdb.ts. Also track recently viewed movies in localStorage and display them in a horizontal list on the Home page. Finally, implement a 'More Like This' section in the movie modal using the /movie/{id}/similar endpoint."

**Why it worked:**
It grouped logical localStorage state updates with API endpoint integrations. Telling the AI exactly what endpoints (`/similar` and `sort_by`) to use prevented it from attempting to filter arrays locally, ensuring performant API-driven features.

## 3. What I Fixed Manually
**Issue 1: Hydration Mismatch**
The AI initialized state directly from `window.location.search`, causing the server to render differently than the client.
**Fix:**
```typescript
// Moved location read into useEffect
useEffect(() => {
  const page = new URLSearchParams(window.location.search).get('page');
  if (page) setCurrentPage(Number(page));
}, []);
```

**Issue 2: Search Debounce Reset**
The search bar triggered an API call even when the query was the same.
**Fix:**
```typescript
const handleSearch = (query: string) => {
  if (query !== searchQuery) { // Added equality check
    setSearchQuery(query);
    setCurrentPage(1);
  }
};
```

**Prompt 5 (Used for Favourites & Watch Later Lists):**
> "Add two separate user lists: Favourites (Heart icon, filled red #E50914 when active) and Watch Later (Bookmark icon, filled yellow when active). Add navigation tabs in the Navbar between logo and search to switch between Discover, Favourites, and Watch Later views. Show a persistent red heart badge on the top-left of liked movie cards. Filter dropdowns in Navbar should only appear in Discover mode."

**Why it worked:**
Being explicit about icon style (red heart, yellow bookmark), badge visibility (persistent on card top-left), and which UI elements to conditionally hide (filter dropdowns in list views) prevented the AI from guessing and building a single-purpose "list" button instead of two separate clearly-differentiated controls.
