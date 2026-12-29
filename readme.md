# Campus Lost and Found Portal

A full-stack React, Node.js, Express, and MongoDB application for reporting and managing lost or found items on campus.

## Project Structure

- `frontend/` - React application
- `backend/` - Express REST API

## Prerequisites

- Node.js 18 or later
- MongoDB running locally or a MongoDB Atlas connection string

## Local Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Update `MONGO_URI` in `backend/.env` and keep `PORT=5000`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend uses `VITE_API_URL` and defaults to `http://localhost:5000/api`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create an item report |
| GET | `/api/items` | Get item reports; supports `search`, `reportType`, and `category` |
| GET | `/api/items/:id` | Get one item |
| PUT | `/api/items/:id` | Update item details or status |
| DELETE | `/api/items/:id` | Delete an item |
| GET | `/api/dashboard` | Get portal statistics |

MongoDB database: `CampusLostFoundDB`

MongoDB collection: `items`