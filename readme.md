# Campus Lost and Found Portal

A full-stack React, Node.js, Express, and MongoDB application for reporting and managing lost or found items on campus.
live url:-https://campus-lost-found-portal-zygh.onrender.com/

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

## Deploy to Render

The root `render.yaml` configures a single Render web service that builds the React app and serves it from Express alongside the REST API.

1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint**, connect the `fsd3-mt2` repository, and deploy.
3. When prompted, provide `MONGO_URI` as a secret environment variable using your MongoDB Atlas connection string. Do not commit this value.
4. In MongoDB Atlas, allow network access for the deployed Render service. Use a restricted IP range where possible.

Render builds the frontend and backend together; the deployed frontend calls the API at `/api`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create an item report |
| GET | `/api/items` | Get item reports; supports `search`, `reportType`, and `category` |
| GET | `/api/items/:id` | Get one item |
| PUT | `/api/items/:id` | Update item details or status |
| DELETE | `/api/items/:id` | Delete an item |
| GET | `/api/dashboard` | Get portal statistics |

MongoDB database: `cse13DB`

MongoDB collection: `items`
