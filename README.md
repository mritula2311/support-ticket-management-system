# Support Ticket Management System (FSD-24)

## Project Overview

This project implements Assignment FSD-24: a full-stack Support Ticket Management System where:
- CUSTOMER users can register/login, create tickets, and view their own tickets.
- AGENT users can register/login, view assigned tickets, update ticket status, and reassign tickets.
- Reassignment is strictly limited to one successful reassignment per ticket.

The system uses database persistence for tickets and reassignment history and enforces JWT authentication with role-based access controls in backend APIs and frontend views.

## Tech Stack

- Frontend: React (Vite), React Router, Axios
- Backend: Node.js, Express, JWT auth middleware
- Database: MongoDB with Mongoose
- Testing: Removed from repository per current submission preference

## User Roles And Permissions

CUSTOMER:
- Register and login
- Create support ticket
- View only own tickets and ticket status

AGENT:
- Register and login
- View assigned tickets
- Update status of assigned tickets
- Reassign ticket once (global one-time reassignment per ticket)

## API Endpoints

Auth:
- POST `/api/auth/register` - register CUSTOMER or AGENT
- POST `/api/auth/login` - login and receive JWT
- GET `/api/auth/me` - get current user profile (JWT required)
- GET `/api/auth/agents` - list agents (JWT + AGENT role required)

Tickets:
- POST `/api/tickets` - create ticket (JWT + CUSTOMER)
- GET `/api/tickets/my` - get own tickets (JWT + CUSTOMER)
- GET `/api/tickets` - get assigned tickets (JWT + AGENT)
- GET `/api/tickets/all` - get all tickets (JWT + AGENT)
- PATCH `/api/tickets/:id/status` - update status (JWT + AGENT, assigned ticket only)
- PATCH `/api/tickets/:id/reassign` - reassign ticket once (JWT + AGENT, assigned ticket only)

## Database Schema

User:
- name: String (required)
- email: String (required, unique)
- password: String (required, hashed)
- role: Enum [CUSTOMER, AGENT]

Ticket:
- title: String (required)
- description: String (required)
- status: Enum [OPEN, IN_PROGRESS, RESOLVED, CLOSED]
- customerId: ObjectId -> User (required)
- assignedAgentId: ObjectId -> User (nullable)
- isReassigned: Boolean (default false)
- timestamps

Reassignment:
- ticketId: ObjectId -> Ticket (required)
- fromAgentId: ObjectId -> User (required)
- toAgentId: ObjectId -> User (required)
- reassignedAt: Date

## Critical Business Rule

A ticket can be reassigned only once.

Implementation behavior:
- First reassignment sets `ticket.isReassigned = true` and records a `Reassignment` document.
- Any further reassignment attempt returns HTTP 400 and is rejected.

## Local Setup

### Prerequisites
- Node.js 18+
- MongoDB local instance or MongoDB Atlas URI

### Backend
1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example`
4. Start server: `npm run dev`

Backend `.env` example:
```env
PORT=5000
DATABASE_URL=mongodb://localhost:27017/support-ticket-system
JWT_SECRET=replace_with_secure_secret
NODE_ENV=development
```

### Connect Backend To MongoDB Atlas
1. Create a free cluster in MongoDB Atlas.
2. In Atlas, create a database user with read/write privileges.
3. In Atlas Network Access, allow your IP (or `0.0.0.0/0` for testing only).
4. In Atlas, click Connect > Drivers and copy your connection string.
5. Replace `<username>`, `<password>`, and database name in the URI.
6. Put the final URI in backend `.env` as `DATABASE_URL`.

Example:
```env
DATABASE_URL=mongodb+srv://yourUser:yourPassword@cluster0.xxxxx.mongodb.net/support-ticket-system?retryWrites=true&w=majority&appName=Cluster0
```

The backend uses `DATABASE_URL` first, and falls back to `MONGO_URI` if needed.

### Frontend
1. `cd frontend`
2. `npm install`
3. Create `.env` with API base URL
4. Start app: `npm run dev`

Frontend `.env` example:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Validation Commands

Backend:
- `cd backend && npm run dev`

Frontend:
- `cd frontend && npm run lint && npm run build`

## Live Deployment Workflow

Default deployment flow (required for submission):

1. Deploy backend (Render/Railway/other Node host)
2. Set backend env vars:
	- `DATABASE_URL`
	- `JWT_SECRET`
	- `NODE_ENV=production`
3. Confirm backend health and API route availability.
4. Deploy frontend (Vercel/Netlify/other static host).
5. Set frontend env var:
	- `VITE_API_BASE_URL=<deployed-backend-url>/api`
6. Verify login/register + role dashboards + ticket flows using live URLs.

## Live Links

- Frontend: `PENDING_FRONTEND_DEPLOYMENT_LINK`
- Backend: `PENDING_BACKEND_DEPLOYMENT_LINK`
