# Pastebin Lite

A simple Pastebin clone built with Next.js.

## Features
- Create text pastes with expiration
- View pastes via unique URLs  
- Set time-based or view-based limits
- Clean, modern interface
- No registration required

## How to Use
1. Visit the website
2. Paste your text in the form
3. Set expiration/views (optional)
4. Get a unique URL
5. Share with anyone
6. It auto-deletes when expired

## Tech Stack
- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: Next.js API Routes
- **Storage**: In-memory (with Redis-ready setup)
- **Deployment**: Vercel

## API Endpoints
- `POST /api/pastes` - Create new paste
- `GET /api/pastes/:id` - Get paste by ID  
- `GET /p/:id` - View paste in browser
- `GET /api/healthz` - Health check

## Run Locally
```bash
git clone [your-repo-url]
cd pastebin-lite
npm install
npm run dev