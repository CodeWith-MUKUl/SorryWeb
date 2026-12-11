# Sorry, My Love 🧸💗

A responsive, animated apology microsite built with Next.js App Router, React 19, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalise it

Edit `components/ApologyPage.tsx`:
- `GIRLFRIEND_NAME`: her name or nickname
- `YOUR_NAME`: your name
- `APOLOGY_NOTE`: the main personal apology
- `LOVE_REASONS`: the small message cards
- `MEMORIES`: replace the memory card text with your own moments

The photo area currently uses cute illustrated placeholders. Replace each placeholder `<div className="memory-art">` with an `<Image />` or `<img>` using your own photos when you're ready.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Keep the default Next.js settings and deploy.

No API keys or backend are required. The envelope, sound toggle, confetti-style heart burst, playful response buttons, and share/copy actions work in the browser.
