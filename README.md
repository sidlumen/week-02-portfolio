# Sidney Chiang — Portfolio

A personal portfolio site built with Next.js, TypeScript, and Tailwind CSS as part of a full-stack development course (Week 2).

## What's in it

- **Home** ([app/page.tsx](app/page.tsx)) — short intro and CTAs to other pages.
- **About** ([app/about/page.tsx](app/about/page.tsx)) — bio plus a skills list rendered with `.map()`.
- **Projects** ([app/projects/page.tsx](app/projects/page.tsx)) — project gallery with a tag filter powered by `useState`. Renders each project through a reusable [`ProjectCard`](components/ProjectCard.tsx) component.
- **Shared layout** ([app/layout.tsx](app/layout.tsx)) — header navigation and footer that appear on every page.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Getting started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
app/
  layout.tsx        # Root layout: nav, footer, fonts, metadata
  page.tsx          # Home
  about/page.tsx    # About
  projects/page.tsx # Projects (client component, useState filter)
components/
  ProjectCard.tsx   # Reusable card used on the Projects page
```

## Notes

The Projects page uses the `"use client"` directive because it relies on `useState` and click handlers. The other pages stay as Server Components so they ship less JavaScript.
