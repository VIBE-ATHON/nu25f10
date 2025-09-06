site link https://suggestionplatform.mgx.world

https://mgx.dev/app/f3a5e20967ba49d5b6ae6d71dea8a5ae
# Shadcn-UI Template Usage Instructions

## technology stack

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

All shadcn/ui components have been downloaded under `@/components/ui`.

## File Structure

- `index.html` - HTML entry point
- `vite.config.ts` - Vite configuration file
- `tailwind.config.js` - Tailwind CSS configuration file
- `package.json` - NPM dependencies and scripts
- `src/app.tsx` - Root component of the project
- `src/main.tsx` - Project entry point
- `src/index.css` - Existing CSS configuration
- `src/pages/Index.tsx` - Home page logic

## Components

- All shadcn/ui components are pre-downloaded and available at `@/components/ui`

## Styling

- Add global styles to `src/index.css` or create new CSS files as needed
- Use Tailwind classes for styling components

## Development

- Import components from `@/components/ui` in your React components
- Customize the UI by modifying the Tailwind configuration

## Note

- The `@/` path alias points to the `src/` directory
- In your typescript code, don't re-export types that you're already importing

# Commands

**Install Dependencies**

```shell
pnpm i
```

**Add Dependencies**

```shell
pnpm add some_new_dependency

**Start Preview**

```shell
pnpm run dev
```

**To build**

```shell
pnpm run build
```


Problem: Students hesitate to give honest feedback because existing suggestion portals feel like black holes—submissions are anonymous but unstructured, hard to prioritize, and rarely show visible outcomes. Faculty end up with a pile of raw comments, wasting time sifting through noise and missing critical insights. This lack of transparency discourages students and prevents organizers from improving effectively.

Solution: Our MVP is a digital suggestion box reimagined. Students submit feedback anonymously, and an AI system instantly classifies it by category, sentiment, audience (Faculty vs General), tags, and impact level (Quick Fix, Needs Review, Long Term). A modern, interactive interface with light/dark mode, gradient mouse-trail background, and upvote/downvote makes feedback engaging. Faculty benefit from tag search, smart grouping, and weekly digests, while a transparency layer lets them mark items as Seen, In Review, or Resolved. Unlike static portals, this solution creates a dynamic, trust-driven ecosystem where student voices are organized, prioritized, and visibly acted upon.
