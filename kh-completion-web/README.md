# KH Completion Web

**Made by a fan, for the fans.**

KH Completion is an unofficial companion website for **Kingdom Hearts II Final Mix**. It was created to bring treasure chest locations and item information together in one place, helping fellow fans explore the game and work toward 100% completion on whichever platform they play.

> **v1.0.0 scope:** Browse game information. Saving collected chests, user accounts, and achievement progress are **not** implemented yet.

## What's included in v1.0.0

- **Home:** Introduces the project and its fan-made purpose.
- **Worlds:** Displays the game's worlds with their world icons.
- **World details:** Click a world to view its treasure chests, grouped by location.
- **Treasure items:** Each chest displays a chest icon, the item icon, and the item name.
- **Navigation:** A shared horizontal navbar connects Home and Worlds.
- **Game-inspired styling:** A layout inspired by Kingdom Hearts II menus, using deep blues and colorful game assets.
- **API integration:** Loads world and chest data from the KH Completion API.

The initial backend data includes 16 worlds and 301 treasure chests. Some worlds may have no registered chests.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- TanStack Query
- Axios
- pnpm

## Run locally

**Requirements:** Node.js compatible with the project's Vite version, pnpm, and the KH Completion API running locally.

1. Start PostgreSQL and the **KH Completion API** first. The API is expected at `http://localhost:8080`.
2. Install frontend dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

### API connection

The frontend uses Axios with the base URL `/kh-api`. In development, Vite proxies this prefix to the Spring Boot backend:

```ts
// vite.config.ts — relevant section
server: {
  proxy: {
    "/kh-api": {
      target: "http://localhost:8080",
      changeOrigin: true,
    },
  },
},
```

When deploying the frontend, configure your web server or hosting platform to route `/kh-api` requests to the backend, or adapt the frontend API configuration for the deployed API URL.

## Pages and routes

| Route              | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `/`                | Home page and project introduction.                   |
| `/worlds`          | World selection using the original-style world icons. |
| `/worlds/:worldId` | Chests in the selected world, grouped by location.    |

World IDs come from the API; don't assume a fixed ID for a given world.

## Asset organization

Game-related PNGs live in Vite's `public` directory:

```text
public/
└── images/
    ├── worlds/     # World images
    ├── chests/     # small-chest.png
    └── items/      # Item icons, map.png, recipe.png, etc.
```

Images in `public` are referenced from the site root:

```tsx
<img src="/images/chests/small-chest.png" alt="Treasure chest" />
```

Item image paths are supplied by the API. Multiple map items can share `map.png`, and recipe items can share `recipe.png`.

## Project status

**v1.0.0** focuses on navigating worlds and viewing treasure chest data. Planned possibilities include marking treasures as collected, saving progress, and showing enemy drops or overall completion statistics in the UI. These features are not available in the current version.

## Disclaimer

KH Completion is an unofficial, non-commercial fan project and is not affiliated with, endorsed by, or sponsored by Square Enix or Disney. Kingdom Hearts and related names, characters, and game assets belong to their respective owners.
