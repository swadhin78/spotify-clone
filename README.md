# Spotify Clone — Basic (Offline demo)

## What is included
- Frontend: React (Vite) + Tailwind starter UI
- Backend: Node + Express mock API serving `tracks.json`
- Sample public MP3 links (SoundHelix) so audio plays out of the box

## Run locally

1. Start backend
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend will run at http://localhost:4000

2. Start frontend
   ```bash
   cd frontend
   npm install
   # Initialize Tailwind (only needed if you want proper Tailwind processing)
   npx tailwindcss init -p
   npm run dev
   ```
   Frontend dev server typically runs at http://localhost:5173

3. Open the frontend URL and you should see the app. It fetches tracks from the backend.

## Notes
- If you don't want to setup Tailwind, you can still open `src/index.css` and remove Tailwind directives and add simple CSS.
- This is a starter project — ask me if you want: Spotify OAuth, deploy scripts, or a ZIP with a production-ready build.
