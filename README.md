# Clutch Arena
Responsive frontend redesign of NIAT Clutch. Open dist/index.html to preview it locally.

## Publish on Vercel
Extract the ZIP. Open a terminal in the folder containing vercel.json and run:
```
npx vercel --prod
```
Sign in if prompted and create a new project. Alternatively, commit the extracted files to a Git repository and import it into Vercel. Use the Other framework preset and dist as the output directory. No dependency installation or build step is required.

## Edit the frontend
dist/index.html contains page structure, dist/style.css controls layout, and dist/app.js contains game cards, city data, FAQ and the reflex game. The city and game availability data is a snapshot from 29 November 2026. Login, registration and authoritative game details open the original NIAT Clutch service.

Game images originate from niat-clutch.vercel.app and belong to their respective owners. Barlow Condensed is distributed under the SIL Open Font License in dist/assets.
