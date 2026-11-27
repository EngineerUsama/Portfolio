# Engr. Usama | Portfolio (Next.js 15)

Next.js 15 App Router, TypeScript, Tailwind CSS v4, lucide-react and next/font
(Anton, Geist, Geist Mono, Caveat Brush). All content comes from your resume and
lives in `lib/data.ts`.

## Run it on Windows

Install Node.js LTS (version 20 or newer) first, then in PowerShell:

    cd portfolio-next
    npm install
    npm run dev

Open http://localhost:3000. For a production check run `npm run build` then `npm start`.

## Deploy free on Vercel

1. Push this folder to a GitHub repo (it replaces your old Portfolio repo, or use a new one).
2. Go to vercel.com, choose Add New, Project, and import the repo.
3. Vercel detects Next.js. Keep the defaults and press Deploy.
4. Every later `git push` redeploys automatically. To keep portfoliousama.vercel.app,
   import it into the same Vercel project that already owns that domain.

Or from the terminal: `npm i -g vercel`, then `vercel` and follow the prompts.

## The robot cursor build

Every element marked `data-build="type" | "pop" | "wipe"` is built live by the agents
(`lib/engine.ts`). Add the attribute to any new element and it joins the animation.

- Dock buttons: Pause, Agents on/off (saved in localStorage), Tour
- Keys: T tour, A agents, P pause, Esc stops the tour (scrolling also stops it)
- `?agents=on` forces the animation even with reduced motion, `?agents=off` disables it
- The tour starts by itself on every visit once the hero is built, and any scroll, touch,
  key press or click stops it. `?tour=off` disables the automatic start.
- The tour scrolls only as fast as the bots can build, so there is never blank space.
  The Tour button reloads the page and runs it again for screen recording.
- Numbers marked `data-build="count"` count up from 0 when they are built.

## Editing

- Text, projects, timeline, skills: `lib/data.ts`
- Colors and animation CSS: `app/globals.css` (accent red is `#ff3b2f`)
- Headshot: `public/headshot.webp` (transparent cutout, replace with your own)
- Resume download: `public/Usama_Resume.pdf`
