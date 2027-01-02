# Riya Singh Portfolio

A modern React, TypeScript, and Vite implementation of Riya Singh's personal software engineering portfolio.Build has warm visual identity, responsive layout, navigation, project content, resume download, social links, and canvas sprite character.

## Technology stack

- React 19 for declarative UI components
- TypeScript for typed props, data, and application behavior
- Vite for a fast development server and production bundling
- Modern global CSS for the existing warm, responsive visual system
- HTML5 Canvas for the sprite-sheet character
- ESLint and Prettier for code quality and formatting
- Vitest and Testing Library for unit tests
- Playwright for browser and responsive tests

## Prerequisites

- Node.js 20 or newer; Node.js 26 is installed in this workspace
- npm 10 or newer

## Installation

```bash
npm install
npx playwright install chromium
```

## Running locally

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

### If the project is already set up

From any new terminal, move into the project directory and start the development server:

```bash
cd /Users/riyasingh/Projects/riyasingh.dev
npm run dev
```

You only need to run `npm install` again after cloning the repository or changing dependencies in `package.json`. You do not need to repeat that step for every local session.

To stop the server, press `Ctrl+C` in the terminal where Vite is running.

To open the app in a browser, visit `http://localhost:5173` or the exact local URL shown in the terminal.

## Production build

```bash
npm run build
```

The deployable static site is generated in `dist/`.

## Preview the production build

```bash
npm run preview
```

## Code quality

```bash
npm run lint
npm run format:check
npm run format
npm run test
npm run test:e2e
```

## Project architecture

```text
src/
  components/       Shared UI: navbar, hero, canvas, links, footer
  sections/         Independent portfolio sections
  data/             Typed project, experience, skill, study, and achievement content
  hooks/            Shared active-section behavior
  styles/           Consolidated global CSS
  types/            Interfaces shared across components and data
  test/             Unit-test setup
  App.tsx           Top-level page composition
  main.tsx          React entry point
tests/              Playwright browser tests
public/assets/      Character sprite and downloadable resume
```

## How the application works

`src/main.tsx` mounts `App` into the `#root` element. `App.tsx` composes the navbar, hero, sections, and footer. Sections receive content from typed data files instead of large HTML strings.

`src/data/projects.ts` exports the project array. `Projects.tsx` maps over it and renders a card for every project. Adding a new project only requires a new typed object in that array.

`useActiveSection.ts` tracks scroll position with `requestAnimationFrame` and updates the active nav item. `Navbar.tsx` also manages the mobile menu state and smooth hash scrolling.

`AnimatedCharacter.tsx` loads `/assets/images/character-sprite-sheet.png`, removes near-white pixels for transparency, selects frames according to pointer position, interpolates between frames, handles DPR/resizing, and cleans up animation and event listeners on unmount.

The original sprite dimensions are 3933×384 with nine 437px-wide frames. The existing frame order is preserved in `FRAME_ORDER`.

`src/styles/global.css` contains variables, base styles, component layout, and responsive breakpoints. It replaces the original overlapping refinement blocks with one consistent stylesheet.

## Modify the portfolio

- Add a project: append an object to `src/data/projects.ts`.
- Update experience: edit `src/data/experience.ts`.
- Add a skill: add a string to a group in `src/data/skills.ts`.
- Add an achievement: append an object to `src/data/skills.ts`.
- Change the resume: replace `public/assets/documents/Riya_Singh_Resume.pdf`.
- Update social links: edit `src/components/SocialLinks.tsx` and project actions in `src/data/projects.ts`.
- Change colours or typography: edit the CSS variables near the top of `src/styles/global.css`.
- Modify character behavior: edit frame constants and pointer logic in `src/components/AnimatedCharacter.tsx`.

## Deployment

Deploy the contents of `dist/` to a static host such as Netlify, GitHub Pages, Cloudflare Pages, or Vercel. Configure the host to serve `index.html` as the entry document. No backend or server-side environment variables are required.

## Original implementation

The original `interactive-hero.html` remains as a visual and content reference. It was a 1,156-line static document with inline CSS, two inline scripts, repeated refinement blocks, and `innerHTML` replacement logic. React now separates UI from behavior, content from rendering, and CSS from markup, while preserving the original asset and interaction model.
