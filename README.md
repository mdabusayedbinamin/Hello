# A Universe Made for You — Birthday Website

A romantic, cinematic, interactive birthday experience built with React + Vite, Three.js starfield, GSAP-ready architecture, Framer Motion, Lenis, and Canvas Confetti.

## Run locally

1. Install Node.js 18 or newer.
2. Extract the ZIP and open this folder in VS Code.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).
5. For a production build, run `npm run build`. Preview it with `npm run preview`.

## Personalize before sharing

Edit `src/data/birthdayData.js`:
- `name`, `nickname`, `birthday`
- `welcomeLine`, `birthdayLine`, `finalLetter`
- `memories`, `letters`, `wishes`, and `reasons`

Replace the three sample memory SVGs in `public/images/memories/` with your own images. Keep the filenames `memory-1.svg`, `memory-2.svg`, `memory-3.svg`, or update the image paths in `birthdayData.js`.

## Music

The music button starts a gentle synthesized ambient sound only after the visitor clicks it (browser autoplay rules are respected). The `howler` dependency is included if you later want to replace this with an MP3 track. Add your licensed audio to `public/audio/` and wire it in `src/App.jsx`.

## Included experiences

- Animated welcome / secret entrance
- Three.js starfield background
- Interactive CSS 3D gift box opening and confetti burst
- Birthday reveal and live countdown
- Clickable memory cards and photo modal
- Five open-when letters
- Interactive star wishes
- Reasons I adore you list
- Time capsule interaction
- Animated birthday cake and candle-blow reveal
- Final personal letter, replay, responsive layout, and reduced-motion support

## Notes

This is a complete frontend project. It does not require a backend. Replace all sample wording and images with personal content before publishing. The sample birthday is set to `2026-12-25`; change it to the correct date in `birthdayData.js`.
