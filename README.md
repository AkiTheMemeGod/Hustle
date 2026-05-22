# FreelanceOS

Personal CRM + business dashboard for freelance web designers selling websites to local businesses (Indian and US clients).

## Tech Stack

- **Frontend**: React (Vite), React Router v6, TailwindCSS, Recharts, @dnd-kit/core
- **Backend**: Node.js + Express REST API
- **Database**: MongoDB with Mongoose
- **Auth**: JWT (single admin user)

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally (or a remote `MONGO_URI`)

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd Hustle
```

### 2. Server setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and set your `MONGO_URI` and `JWT_SECRET`.

### 3. Client setup

```bash
cd ../client
npm install
```

### 4. Seed sample data (optional)

```bash
cd ../server
node seed.js
```

This creates admin user, sample clients, projects, cold calls, and income entries.

### 5. Run the app

**Terminal 1 — API:**

```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**

```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Login:** `admin@freelanceos.com` / `admin123`

> On first server start (without seed), an admin user is auto-created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`.

## Project Structure

```
/client          React frontend (Vite)
/server          Express API + Mongoose models
  /models        User, Client, Project, ColdCall, Income
  /routes        API routers
  /controllers   Route handlers
  /middleware    JWT auth
  /config        MongoDB connection
  seed.js        Sample data script
```

## API Routes

| Resource   | Endpoints |
|-----------|-----------|
| Auth      | `POST /api/auth/login`, `GET /api/auth/me` |
| Clients   | CRUD + `POST /api/clients/:id/notes` |
| Projects  | CRUD + `PATCH /api/projects/:id/deliverables/:itemId` |
| Cold Calls| CRUD + `POST /api/coldcalls/:id/convert`, `GET /api/coldcalls/stats` |
| Finance   | CRUD + `GET /api/finance/summary`, `GET /api/finance/export` |
| Dashboard | `GET /api/dashboard/stats` |

## Features

- Dashboard with metrics, charts, recent projects, follow-ups
- Client CRM with journal notes and filters
- Project Kanban (drag-and-drop) + table view
- Cold call tracker with conversion to client
- Finance tracker with CSV export
- Static playbook (8 tabs) for sales reference
- Dark/light mode, responsive sidebar, toast notifications

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/freelanceos
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@freelanceos.com
ADMIN_PASSWORD=admin123
```

## Docker

Run the full stack (MongoDB + API + production frontend behind nginx) with Docker Compose.

### Prerequisites

- Docker Engine 24+ and Docker Compose v2

### Production (recommended)

1. Create env file at the project root:

```bash
cp .env.docker.example .env
```

Edit `.env` and set a strong `JWT_SECRET`.

2. Build and start:

```bash
docker compose up --build -d
```

3. Open the app: [http://localhost:8080](http://localhost:8080) (or the port set in `WEB_PORT`)

4. Seed sample data (first time only):

```bash
docker compose exec api node seed.js
```

5. Login: `admin@freelanceos.com` / `admin123`

**Stop:**

```bash
docker compose down
```

**Stop and remove database volume:**

```bash
docker compose down -v
```

### Services

| Service | Role | Access |
|---------|------|--------|
| `mongo` | MongoDB 7 | Internal only |
| `api` | Express API | Proxied at `/api` via nginx |
| `web` | React build + nginx | `http://localhost:8080` |

The frontend uses relative `/api` URLs; nginx proxies them to the API container.

### Development with Docker

Hot-reload for API and Vite dev server:

```bash
docker compose -f docker-compose.dev.yml up --build
```

- App: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:5000](http://localhost:5000)
- MongoDB exposed on `27017` for local tools

Seed in dev:

```bash
docker compose -f docker-compose.dev.yml exec api node seed.js
```
