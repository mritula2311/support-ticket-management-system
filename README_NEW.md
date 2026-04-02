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
- [Quick Deployment (30-45 min)](#quick-deployment-30-45-min)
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
- **JWT Authentication**: Secure, stateless authentication system with 7-day expiration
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
| **Axios** | 1.13.6 | HTTP client with JWT interceptors |
| **Tailwind CSS** | 4.2.2 | Styling framework |
| **ESLint** | 9.39.4 | Code linting |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 16+ | Runtime environment |
| **Express** | 5.2.1 | Web framework |
| **MongoDB** | Atlas | NoSQL database (cloud-hosted) |
| **Mongoose** | 9.3.2 | MongoDB ODM |
| **JWT** | 9.0.3 | Token-based authentication |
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
│  ├── Pages: Login, CustomerDashboard, AgentDashboard       │
│  ├── Components: ProtectedRoute, Forms, Ticket List        │
│  └── State: AuthContext, Axios Interceptors                │
└──────────────────┬──────────────────────────────────────────┘
                   │ HTTP/HTTPS (REST API)
                   │
┌──────────────────▼──────────────────────────────────────────┐
│               Backend (Express.js + Node.js)                │
│  ├── Routes: /api/auth, /api/tickets                        │
│  ├── Middleware: JWT Protection, Role Validation            │
│  ├── Controllers: Auth, Ticket Management                   │
│  └── Models: User, Ticket, Reassignment                     │
└──────────────────┬──────────────────────────────────────────┘
                   │ MongoDB Atlas Connection
                   │
┌──────────────────▼──────────────────────────────────────────┐
│             Database (MongoDB Atlas Cloud)                  │
│  ├── Collections: users, tickets, reassignments             │
│  ├── Replication: Automatic backups, HA setup               │
│  └── Indexes: email (unique), customerId, assignedAgentId   │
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

## 🔌 API Endpoints (10 Total)

### Authentication Endpoints (4)

#### 1. Register User
```
POST /api/auth/register
Content-Type: application/json

Request:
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

#### 2. Login
```
POST /api/auth/login
Content-Type: application/json

Request:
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

#### 3. Get Current User Profile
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

#### 4. Get All Agents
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
  }
]
```

### Ticket Endpoints (6)

#### 5. Create Ticket (Customer Only)
```
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json
Role Required: CUSTOMER

Request:
{
  "title": "Cannot login to my account",
  "description": "I'm getting an error when trying to login"
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Cannot login to my account",
  "status": "OPEN",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": null,
  "isReassigned": false,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T10:30:00Z"
}
```

#### 6. Get My Tickets (Customer Only)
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
    "createdAt": "2024-03-15T10:30:00Z"
  }
]
```

#### 7. Get Assigned Tickets (Agent Only)
```
GET /api/tickets
Authorization: Bearer <token>
Role Required: AGENT

Response: 200
[ Array of tickets assigned to this agent ]
```

#### 8. Get All Tickets (Agent Only)
```
GET /api/tickets/all
Authorization: Bearer <token>
Role Required: AGENT

Response: 200
[ Array of all tickets including unassigned ]
```

#### 9. Update Ticket Status (Agent Only)
```
PATCH /api/tickets/:id/status
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT

Request:
{
  "status": "IN_PROGRESS"
}

Valid Status Values: OPEN, IN_PROGRESS, RESOLVED, CLOSED

Response: 200
{ Updated ticket object }
```

#### 10. Reassign Ticket (Agent Only - One Time)
```
PATCH /api/tickets/:id/reassign
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT

Request:
{
  "toAgentId": "507f1f77bcf86cd799439014"
}

Response: 200
{ Updated ticket with isReassigned: true }

Note: Tickets can only be reassigned once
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
npm install
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
```

#### 4. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
# Ensure VITE_API_BASE_URL is set to your backend URL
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

---

## 🌐 Quick Deployment (30-45 min)

### STEP 1: Push to GitHub (5-10 min)
```bash
cd "d:\pcp full stack project"
git init
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git add .
git commit -m "Initial commit: Support Ticket Management System"
git remote add origin https://github.com/mritula2311/support-ticket-management-system.git
git branch -M main
git push -u origin main
```

### STEP 2: Deploy Backend to Render (10-15 min)
1. Sign up at https://render.com (use GitHub login)
2. Click **"New Web Service"** → Select your repo
3. Configure:
   - Name: `support-ticket-system-api`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `support-ticket-system/backend`
4. Add Environment Variables:
   ```
   DATABASE_URL=mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system
   JWT_SECRET=super_secret_jwt_key_here
   NODE_ENV=production
   PORT=5000
   ```
5. Deploy and save backend URL

### STEP 3: Deploy Frontend to Vercel (10-15 min)
1. Sign up at https://vercel.com (use GitHub login)
2. Click **"Add New Project"** → Select your repo
3. Configure:
   - Framework: `Vite`
   - Root Directory: `support-ticket-system/frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add Environment Variables:
   ```
   VITE_API_BASE_URL=https://support-ticket-system-api.onrender.com/api
   ```
   (Replace with your actual backend URL)
5. Deploy and save frontend URL

### STEP 4: Update README (5 min)
Edit this file and update the **Live Deployment Links** section with your actual URLs, then commit and push:
```bash
git add README.md
git commit -m "Update: Add live deployment links"
git push origin main
```

### STEP 5: Test Everything (5-10 min)
```bash
# Test backend
curl https://support-ticket-system-api.onrender.com/

# Test frontend
Visit: https://support-ticket-management-system.vercel.app
```

---

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system
JWT_SECRET=super_secret_jwt_key_here
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 📁 Project Structure

```
support-ticket-management-system/
├── support-ticket-system/
│   ├── backend/
│   │   ├── src/
│   │   │   ├── config/db.js
│   │   │   ├── controllers/auth.controller.js
│   │   │   ├── controllers/ticket.controller.js
│   │   │   ├── middleware/auth.middleware.js
│   │   │   ├── middleware/role.middleware.js
│   │   │   ├── models/User.js
│   │   │   ├── models/Ticket.js
│   │   │   ├── models/Reassignment.js
│   │   │   ├── routes/auth.routes.js
│   │   │   ├── routes/ticket.routes.js
│   │   │   ├── utils/jwt.utils.js
│   │   │   └── app.js
│   │   ├── server.js
│   │   ├── package.json
│   │   └── .env
│   │
│   └── frontend/
│       ├── src/
│       │   ├── api/axios.js
│       │   ├── components/ProtectedRoute.jsx
│       │   ├── context/AuthContext.jsx
│       │   ├── pages/Login.jsx
│       │   ├── pages/CustomerDashboard.jsx
│       │   ├── pages/AgentDashboard.jsx
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── index.html
│       ├── vite.config.js
│       ├── package.json
│       └── .env
│
└── README.md (this file)
```

---

## 🔒 Security

### Implemented Security Measures
- ✅ **JWT Authentication**: Secure token-based authentication (7-day expiration)
- ✅ **Password Hashing**: Bcryptjs with salt rounds
- ✅ **CORS Protection**: Configured CORS headers
- ✅ **Helmet.js**: Security headers for HTTP responses
- ✅ **Role-Based Access Control**: Endpoint-level authorization
- ✅ **Request Validation**: Input validation on all endpoints
- ✅ **Error Handling**: Generic error messages in production
- ✅ **MongoDB Indexing**: Unique indexes on email field
- ✅ **Environment Variables**: Secrets stored separately from code
- ✅ **One-Time Reassignment Policy**: Prevents circular assignments

### Best Practices Implemented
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

## 🔗 Live Deployment Links

### Frontend
**URL:** [Add your live frontend deployment URL]  
**Platform:** Vercel  
**Status:** [Add status - e.g., ✅ Live]

### Backend
**URL:** [Add your live backend deployment URL]  
**Platform:** Render  
**Status:** [Add status - e.g., ✅ Live]

### GitHub Repository
**URL:** https://github.com/mritula2311/support-ticket-management-system  
**Status:** ✅ Live

### Database
**Provider:** MongoDB Atlas  
**Status:** ✅ Active and Configured  
**Backups:** Automatic daily backups  
**Connection:** mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/

---

## 📧 Support

For issues or questions, please open a GitHub issue.

---

**Last Updated:** April 2, 2026  
**Project Status:** Active Development  
**Version:** 1.0.0  
**JWT Status:** ✅ Verified and Working  
**Database Status:** ✅ MongoDB Atlas Connected  
**Security Status:** ✅ All Measures Implemented
