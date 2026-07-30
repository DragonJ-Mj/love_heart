# for Rapunzel 💗

A small animated love-note web experience, built in React + Vite.

## What it does
1. Start screen - "for Rapunzel", tap to begin.
2. Matrix rain - baby-pink/black falling-code intro ("decrypting a message...").
3. Countdown - glowing 3, 2, 1.
4. Word reveal - "Are", "You", "Ready", "Love" appear one by one.
5. Heart finale - hundreds of glowing pink particles fly in and assemble into a pulsing heart, "I love you Rapunzel" fades in underneath, with a confetti burst. A replay button restarts the whole sequence.

## Run it locally
    npm install
    npm run dev

Then open the printed local URL (usually http://localhost:5173).

## Build for deployment
    npm run build

This outputs a static site in dist/ which you can drag into Netlify/Vercel, or host anywhere that serves static files.

## Stack
- React 19 + Vite
- framer-motion (transitions)
- canvas-confetti (heart-reveal burst)
- Hand-rolled canvas matrix rain + particle heart animation (no image assets)

## Customize
- Colors live in src/index.css under :root (--pink-deep, --pink-soft, etc).
- The message text is in src/components/HeartReveal.jsx ("I love you Rapunzel").
- Word sequence is in src/components/WordReveal.jsx.
- Timings (STEP_MS, MATRIX_INTRO_MS, formMs) are tweakable constants near the top of each stage component / in App.jsx.
