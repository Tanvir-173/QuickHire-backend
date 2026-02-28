# QuickHire Backend

Express + MongoDB backend for the QuickHire job board.

## Live API URL

- https://backend-coral-pi-51.vercel.app

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- express-validator
- bcryptjs
- CORS

## Features

- Job CRUD endpoints (list, details, create, delete)
- Application submission endpoint
- Signup and login endpoints with role support (`user`, `admin`)
- Request validation using express-validator
- Health endpoint
- Vercel serverless deployment support

## Project Structure

```text
backend/
├─ controllers/
├─ middleware/
├─ models/
├─ routes/
├─ server.js
├─ vercel.json
└─ package.json
```

## Environment Variables

Create `.env` in this folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
DNS_SERVERS=8.8.8.8,1.1.1.1
```

## Install and Run Locally

```bash
npm install
npm run dev
```

Backend runs at:

- http://localhost:5000

## Available Scripts

- `npm run dev` - Run backend with nodemon
- `npm run start` - Run backend with Node.js

## API Endpoints

### Health

- `GET /api/health`

### Jobs

- `GET /api/jobs`
- `GET /api/jobs/:id`
- `POST /api/jobs`
- `DELETE /api/jobs/:id`

### Applications

- `POST /api/applications`

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`

## Deployment (Vercel)

### Vercel Config

`vercel.json` routes all requests to `server.js` using `@vercel/node`.

### Example Deploy Command

```bash
npx vercel --cwd "c:\project_react\JOB-BOARD-APPLICATION\backend" --prod --yes --env MONGO_URI="your_mongodb_connection_string" --env DNS_SERVERS="8.8.8.8,1.1.1.1"
```

## Quick Checks

- Health: `GET https://backend-coral-pi-51.vercel.app/api/health`
- Jobs: `GET https://backend-coral-pi-51.vercel.app/api/jobs`

