# Nestify API (Node.js + Express + MongoDB)

## Setup
1. Create `.env` in `server/`:
```
PORT=5000
CORS_ORIGIN=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/nestify
JWT_SECRET=change_this_in_production
```
2. Install and run:
```
cd server
npm install
npm run dev
```

## Endpoints
- `POST /api/auth/signup` { name, email, password, phone?, address? }
- `POST /api/auth/login` { email, password }
- `GET /api/auth/me` Bearer token

Response contains `{ token, user }` or `{ user }`.

