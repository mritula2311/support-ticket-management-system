# Support Ticket Management System

A full-stack web application for managing customer support tickets with role-based access control, real-time assignments, and comprehensive ticket tracking.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [User Roles & Permissions](#user-roles--permissions)
- [System Architecture](#system-architecture)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Quick Deployment Guide](#quick-deployment-guide)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Security](#security)
- [Contributing](#contributing)
- [Live Deployment Links](#live-deployment-links)

---

## 🎯 Project Overview

The **Support Ticket Management System** is a modern, full-stack application designed to streamline customer support operations. It enables customers to create and track support tickets while allowing support agents to manage, assign, and resolve tickets efficiently.

### Key Highlights:
- **Role-Based Access Control (RBAC)**: Separate dashboards for customers and support agents
- **JWT Authentication**: Secure, stateless authentication system
- **Real-Time Ticket Management**: Create, assign, reassign, and track tickets
- **One-Time Reassignment Policy**: Tickets can be reassigned only once to prevent circular reassignments
- **MongoDB Integration**: Scalable NoSQL database with mongoose ODM
- **Modern Frontend**: React with Vite, Tailwind CSS, and React Router
- **RESTful API**: Express.js backend with comprehensive error handling

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.4 | UI framework |
| **Vite** | 8.0.1 | Build tool & dev server |
| **React Router DOM** | 7.13.2 | Client-side routing |
| **Axios** | 1.13.6 | HTTP client |
| **Tailwind CSS** | 4.2.2 | Styling framework |
| **ESLint** | 9.39.4 | Code linting |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 16+ | Runtime environment |
| **Express** | 5.2.1 | Web framework |
| **MongoDB** | Atlas | NoSQL database |
| **Mongoose** | 9.3.2 | MongoDB ODM |
| **JWT** | 9.0.3 | Authentication |
| **bcryptjs** | 3.0.3 | Password hashing |
| **CORS** | 2.8.6 | Cross-origin requests |
| **Helmet** | 8.1.0 | Security headers |
| **Morgan** | 1.10.1 | HTTP logging |
| **Nodemon** | 3.1.14 | Development reload |

### Database
- **MongoDB Atlas**: Cloud-hosted MongoDB with automatic backups

---

## ✨ Features

### For Customers
- ✅ **User Registration & Login**: Secure authentication with JWT
- ✅ **Create Tickets**: Submit support requests with title and description
- ✅ **View Tickets**: Track all personal tickets with status updates
- ✅ **Real-Time Status**: Monitor ticket progress (OPEN → IN_PROGRESS → RESOLVED → CLOSED)
- ✅ **Agent Assignment**: See which agent is assigned to their ticket
- ✅ **User Dashboard**: Personalized customer dashboard

### For Support Agents
- ✅ **Agent Dashboard**: View all assigned tickets
- ✅ **Unassigned Tickets**: See pool of available tickets to claim
- ✅ **Ticket Assignment**: Assign tickets to themselves or other agents
- ✅ **Status Management**: Update ticket status through workflow
- ✅ **One-Time Reassignment**: Reassign tickets once to another agent
- ✅ **Ticket Tracking**: Complete history of ticket progress

### System Features
- ✅ **JWT Authentication**: Secure API endpoints with token-based auth
- ✅ **Role-Based Routing**: Frontend routes protected by user role
- ✅ **Error Handling**: Comprehensive error messages and validation
- ✅ **Request Logging**: Morgan middleware for request tracking
- ✅ **Security Headers**: Helmet.js for enhanced security
- ✅ **Password Hashing**: Bcryptjs for secure password storage

---

## 👥 User Roles & Permissions

### CUSTOMER Role
| Action | Permission | Route |
|--------|------------|-------|
| Register | ✅ Public | `POST /api/auth/register` |
| Login | ✅ Public | `POST /api/auth/login` |
| View Profile | ✅ Authenticated | `GET /api/auth/me` |
| Create Ticket | ✅ Restricted | `POST /api/tickets` |
| View Own Tickets | ✅ Restricted | `GET /api/tickets/my` |
| View All Agents | ❌ Denied | - |
| Manage Tickets | ❌ Denied | - |

### AGENT Role
| Action | Permission | Route |
|--------|------------|-------|
| Register | ✅ Public | `POST /api/auth/register` |
| Login | ✅ Public | `POST /api/auth/login` |
| View Profile | ✅ Authenticated | `GET /api/auth/me` |
| Get Assigned Tickets | ✅ Restricted | `GET /api/tickets` |
| View All Tickets | ✅ Restricted | `GET /api/tickets/all` |
| Update Ticket Status | ✅ Restricted | `PATCH /api/tickets/:id/status` |
| Reassign Ticket (Once) | ✅ Restricted | `PATCH /api/tickets/:id/reassign` |
| Create Ticket | ❌ Denied | - |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Pages: Login, CustomerDashboard, AgentDashboard      │   │
│  │ Components: ProtectedRoute, Forms, Ticket List       │   │
│  │ State: AuthContext, Axios Interceptors               │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────┘
                   │ HTTP/HTTPS (REST API)
                   │
┌──────────────────▼──────────────────────────────────────────┐
│               Backend (Express.js + Node.js)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Routes: /api/auth, /api/tickets                      │   │
│  │ Middleware: JWT Protection, Role Validation          │   │
│  │ Controllers: Auth, Ticket Management                 │   │
│  │ Models: User, Ticket, Reassignment                   │   │
│  │ Utilities: JWT Generation, Password Hashing          │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────┘
                   │ MongoDB Atlas Connection
                   │
┌──────────────────▼──────────────────────────────────────────┐
│             Database (MongoDB Atlas Cloud)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Collections: users, tickets, reassignments           │   │
│  │ Indexes: email (unique), customerId, assignedAgentId │   │
│  │ Replication: Automatic backups, HA setup             │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed with bcryptjs),
  role: String (enum: ['CUSTOMER', 'AGENT'], default: 'CUSTOMER'),
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Tickets Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  status: String (enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'], default: 'OPEN'),
  customerId: ObjectId (ref: 'User', required),
  assignedAgentId: ObjectId (ref: 'User', default: null),
  isReassigned: Boolean (default: false),
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Reassignments Collection
```javascript
{
  _id: ObjectId,
  ticketId: ObjectId (ref: 'Ticket', required),
  fromAgentId: ObjectId (ref: 'User', required),
  toAgentId: ObjectId (ref: 'User', required),
  reassignedAt: DateTime (default: current time)
}
```

---

## 🔌 API Endpoints

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Get Current User Profile
```
GET /api/auth/me
Authorization: Bearer <token>

Response: 200
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER"
}
```

#### Get All Agents
```
GET /api/auth/agents
Authorization: Bearer <token>
Role Required: AGENT

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Agent Smith",
    "email": "agent@example.com",
    "role": "AGENT"
  },
  ...
]
```

---

### Ticket Endpoints

#### Create Ticket (Customer Only)
```
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json
Role Required: CUSTOMER

{
  "title": "Cannot login to my account",
  "description": "I'm getting an error when trying to login"
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Cannot login to my account",
  "description": "I'm getting an error when trying to login",
  "status": "OPEN",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": null,
  "isReassigned": false,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T10:30:00Z"
}
```

#### Get My Tickets (Customer Only)
```
GET /api/tickets/my
Authorization: Bearer <token>
Role Required: CUSTOMER

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Cannot login to my account",
    "status": "IN_PROGRESS",
    "customerId": "507f1f77bcf86cd799439011",
    "assignedAgentId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Agent Smith",
      "email": "agent@example.com"
    },
    "isReassigned": false,
    "createdAt": "2024-03-15T10:30:00Z",
    "updatedAt": "2024-03-15T11:45:00Z"
  },
  ...
]
```

#### Get Assigned Tickets (Agent Only)
```
GET /api/tickets
Authorization: Bearer <token>
Role Required: AGENT

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Cannot login to my account",
    "status": "IN_PROGRESS",
    "customerId": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "assignedAgentId": "507f1f77bcf86cd799439012",
    "isReassigned": false,
    "createdAt": "2024-03-15T10:30:00Z",
    "updatedAt": "2024-03-15T11:45:00Z"
  },
  ...
]
```

#### Get All Tickets (Agent Only)
```
GET /api/tickets/all
Authorization: Bearer <token>
Role Required: AGENT

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Cannot login to my account",
    "status": "OPEN",
    "customerId": { "_id", "name", "email" },
    "assignedAgentId": null,
    "isReassigned": false,
    "createdAt": "2024-03-15T10:30:00Z",
    "updatedAt": "2024-03-15T10:30:00Z"
  },
  ...
]
```

#### Update Ticket Status (Agent Only)
```
PATCH /api/tickets/:id/status
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT

{
  "status": "IN_PROGRESS"
}

Valid Status Values: OPEN, IN_PROGRESS, RESOLVED, CLOSED

Response: 200
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Cannot login to my account",
  "status": "IN_PROGRESS",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": "507f1f77bcf86cd799439012",
  "isReassigned": false,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T11:50:00Z"
}
```

#### Reassign Ticket (Agent Only - One Time)
```
PATCH /api/tickets/:id/reassign
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT

{
  "toAgentId": "507f1f77bcf86cd799439014"
}

Response: 200
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Cannot login to my account",
  "status": "IN_PROGRESS",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": "507f1f77bcf86cd799439014",
  "isReassigned": true,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T12:00:00Z"
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account
- Git

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/mritula2311/support-ticket-management-system.git
cd support-ticket-management-system
```

#### 2. Install Root Dependencies
```bash
npm install
```

#### 3. Backend Setup
```bash
cd support-ticket-system/backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env and add your MongoDB Atlas connection string
# DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

#### 4. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Ensure VITE_API_BASE_URL is set to your backend URL
# VITE_API_BASE_URL=http://localhost:5000/api
```

### Running Locally

#### Option 1: Run Both Services
```bash
# Terminal 1 - Backend (from root directory)
npm run dev:backend

# Terminal 2 - Frontend (from root directory)
npm run dev:frontend
```

#### Option 2: Run Individually
```bash
# Backend only
cd support-ticket-system/backend
npm run dev

# Frontend only (new terminal)
cd support-ticket-system/frontend
npm run dev
```

**Access Points:**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`
- MongoDB Connection: Configured in backend/.env

---

## 🌐 Deployment

### Frontend Deployment (Vercel/Netlify)

#### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend directory
cd support-ticket-system/frontend

# Deploy
vercel
```

**Frontend Live Link:** [Add your live frontend URL here]

#### Deploy to Netlify
```bash
# Build frontend
npm run build:frontend

# Deploy via Netlify dashboard
# Upload the dist folder from frontend directory
```

### Backend Deployment (Render/Railway/Heroku)

#### Deploy to Render
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables in Render dashboard:
   - `DATABASE_URL`: MongoDB Atlas connection string
   - `JWT_SECRET`: Your JWT secret key
   - `NODE_ENV`: production

**Backend Live Link:** [Add your live backend URL here]

#### Deploy to Railway
1. Connect GitHub repository
2. Add environment variables
3. Deploy automatically on push

### Database

**MongoDB Atlas is already configured:**
- Connection String: `mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system`
- Database: `support-ticket-system`
- Collections: users, tickets, reassignments

---

## 🔐 Environment Variables

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/support-ticket-system

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 📁 Project Structure

```
support-ticket-management-system/
├── support-ticket-system/
│   ├── backend/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   │   └── db.js                 # MongoDB connection
│   │   │   ├── controllers/
│   │   │   │   ├── auth.controller.js    # Auth logic
│   │   │   │   └── ticket.controller.js  # Ticket CRUD
│   │   │   ├── middleware/
│   │   │   │   ├── auth.middleware.js    # JWT verification
│   │   │   │   └── role.middleware.js    # Role validation
│   │   │   ├── models/
│   │   │   │   ├── User.js               # User schema
│   │   │   │   ├── Ticket.js             # Ticket schema
│   │   │   │   └── Reassignment.js       # Reassignment schema
│   │   │   ├── routes/
│   │   │   │   ├── auth.routes.js        # Auth endpoints
│   │   │   │   └── ticket.routes.js      # Ticket endpoints
│   │   │   ├── utils/
│   │   │   │   └── jwt.utils.js          # JWT functions
│   │   │   └── app.js                    # Express app setup
│   │   ├── server.js                     # Entry point
│   │   ├── package.json
│   │   └── .env                          # Environment variables
│   │
│   └── frontend/
│       ├── src/
│       │   ├── api/
│       │   │   └── axios.js              # Axios setup with interceptors
│       │   ├── components/
│       │   │   ├── ProtectedRoute.jsx    # Route protection
│       │   │   └── ...                   # Other components
│       │   ├── context/
│       │   │   └── AuthContext.jsx       # Auth state management
│       │   ├── pages/
│       │   │   ├── Login.jsx
│       │   │   ├── CustomerDashboard.jsx
│       │   │   └── AgentDashboard.jsx
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── index.html
│       ├── vite.config.js
│       ├── package.json
│       └── .env                          # Environment variables
│
└── README.md                              # This file
```

---

## 🔒 Security

### Implemented Security Measures
- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **Password Hashing**: Bcryptjs with salt rounds for password security
- ✅ **CORS Protection**: Configured CORS headers
- ✅ **Helmet.js**: Security headers for HTTP responses
- ✅ **Role-Based Access Control**: Endpoint-level authorization
- ✅ **Request Validation**: Input validation on all endpoints
- ✅ **Error Handling**: Generic error messages in production
- ✅ **MongoDB Indexing**: Unique indexes on email field

### Best Practices
- Tokens expire in 7 days (configurable)
- Passwords never returned in API responses
- Sensitive errors logged server-side only
- Environment variables for all secrets
- HTTPS recommended for production
- SQL injection prevented via MongoDB driver

---

## 📝 License

This project is licensed under the ISC License.

---

## 👨‍💻 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📧 Support

For issues or questions, please open a GitHub issue or contact the development team.

---

## 🔗 Live Deployment Links

### Frontend
**URL:** [Add your live frontend deployment URL]  
**Platform:** [Vercel/Netlify/Other]

### Backend
**URL:** [Add your live backend deployment URL]  
**Platform:** [Render/Railway/Heroku]

### Database
**Provider:** MongoDB Atlas  
**Status:** Active and Configured  
**Backups:** Automatic daily backups

---

**Last Updated:** April 2, 2026  
**Project Status:** Active Development  
**Version:** 1.0.0
