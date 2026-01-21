# OMDB Movie Explorer

A full-stack application to explore movies using the OMDB API, featuring a Node.js caching proxy and a premium React frontend.

## Prerequisites
- Node.js (v16+)
- NPM
- OMDB API Key (Get one at https://www.omdbapi.com/apikey.aspx)

## Setup

### 1. Backend (Server)
The backend proxies requests and handles caching.

1. Navigate to server: `cd server`
2. Install dependencies: `npm install`
3. Configure environment:
   - Open `.env`
   - Set `OMDB_API_KEY=your_key_here` (Default is a sample key which may be limit-reached)
4. Start server: `npm start` (Runs on http://localhost:5000)

### 2. Frontend (Client)
The frontend is a Vite + React application.

1. Open a **new terminal**.
2. Navigate to client: `cd client`
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Open browser at the URL shown (usually http://localhost:5173)

## Features implemented
- **Caching**: Server caches OMDB responses for 1 hour to verify performance and reduce API usage.
- **Search**: Real-time search with debouncing.
- **Micro-interactions**: Hover effects, loading states.
- **Favorites**: Persisted locally.
- **Responsive**: Mobile-friendly grid and layout.
