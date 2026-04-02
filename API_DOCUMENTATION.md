# Support Ticket Management System - API Documentation

## 📚 API Reference

**Base URL:** `https://support-ticket-system-api.onrender.com/api`  
**Version:** 1.0.0  
**Authentication:** JWT Bearer Token  

---

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

**Token Expiration:** 7 days  
**Token Format:** HS256 signed JWT with claims: `{ id, role, iat, exp }`

---

## 📌 Response Format

### Success Response (200, 201)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T10:30:00Z"
}
```

### Error Response (4xx, 5xx)
```json
{
  "message": "Error description here"
}
```

---

## 👤 AUTH ENDPOINTS

### 1. Register User
Create a new user account (Customer or Agent)

```
POST /auth/register
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "CUSTOMER"
}
```

**Parameters:**
- `name` (string, required): User's full name (2-100 characters)
- `email` (string, required): Unique email address
- `password` (string, required): Password (min 6 characters, recommended: 8+)
- `role` (string, optional): `CUSTOMER` or `AGENT` (defaults to `CUSTOMER`)

**Response:** 201 Created
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsInJvbGUiOiJDVVNUT01FUiIsImlhdCI6MTY0OTE5MDU4MSwiZXhwIjoxNjQ5Nzk1MzgxfQ.h8RK4Cq6j5eZqY8M2wQ5x0pL9r1tV2uD3sN6kA7bF0w"
}
```

**Error Responses:**
- `400 Bad Request`: Missing fields or invalid data
- `400 Bad Request`: User already exists with that email
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X POST https://support-ticket-system-api.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "role": "CUSTOMER"
  }'
```

---

### 2. Login
Authenticate and get JWT token

```
POST /auth/login
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Parameters:**
- `email` (string, required): User's email
- `password` (string, required): User's password

**Response:** 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid email or password
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X POST https://support-ticket-system-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

---

### 3. Get Current User Profile
Get authenticated user's profile information

```
GET /auth/me
Authorization: Bearer <token>
```

**Parameters:** None

**Response:** 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER"
}
```

**Error Responses:**
- `401 Unauthorized`: No token provided
- `401 Unauthorized`: Invalid or expired token
- `404 Not Found`: User not found

**Example:**
```bash
curl -X GET https://support-ticket-system-api.onrender.com/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 4. Get All Agents
Get list of all support agents

```
GET /auth/agents
Authorization: Bearer <token>
Role Required: AGENT
```

**Parameters:** None

**Response:** 200 OK
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Agent Smith",
    "email": "agent1@example.com",
    "role": "AGENT"
  },
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Agent Johnson",
    "email": "agent2@example.com",
    "role": "AGENT"
  }
]
```

**Error Responses:**
- `401 Unauthorized`: No token or invalid token
- `403 Forbidden`: Only AGENT role can access
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X GET https://support-ticket-system-api.onrender.com/api/auth/agents \
  -H "Authorization: Bearer <token>"
```

---

## 🎫 TICKET ENDPOINTS

### 1. Create Ticket
Create a new support ticket (Customer only)

```
POST /tickets
Authorization: Bearer <token>
Content-Type: application/json
Role Required: CUSTOMER
```

**Request Body:**
```json
{
  "title": "Cannot login to my account",
  "description": "I keep getting an error message when I try to login"
}
```

**Parameters:**
- `title` (string, required): Ticket title (1-200 characters)
- `description` (string, required): Detailed description (1-2000 characters)

**Response:** 201 Created
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "title": "Cannot login to my account",
  "description": "I keep getting an error message when I try to login",
  "status": "OPEN",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": null,
  "isReassigned": false,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T10:30:00Z"
}
```

**Error Responses:**
- `400 Bad Request`: Missing title or description
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only CUSTOMER role can create tickets
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X POST https://support-ticket-system-api.onrender.com/api/tickets \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Cannot login to my account",
    "description": "I keep getting an error message when I try to login"
  }'
```

---

### 2. Get My Tickets
Get all tickets created by the logged-in customer

```
GET /tickets/my
Authorization: Bearer <token>
Role Required: CUSTOMER
```

**Query Parameters:** None

**Response:** 200 OK
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Cannot login to my account",
    "description": "I keep getting an error message when I try to login",
    "status": "IN_PROGRESS",
    "customerId": "507f1f77bcf86cd799439011",
    "assignedAgentId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Agent Smith",
      "email": "agent1@example.com"
    },
    "isReassigned": false,
    "createdAt": "2024-03-15T10:30:00Z",
    "updatedAt": "2024-03-15T11:45:00Z"
  }
]
```

**Error Responses:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only CUSTOMER role can access
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X GET https://support-ticket-system-api.onrender.com/api/tickets/my \
  -H "Authorization: Bearer <token>"
```

---

### 3. Get Assigned Tickets
Get all tickets assigned to the logged-in agent

```
GET /tickets
Authorization: Bearer <token>
Role Required: AGENT
```

**Query Parameters:** None

**Response:** 200 OK
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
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
  }
]
```

**Error Responses:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only AGENT role can access

**Example:**
```bash
curl -X GET https://support-ticket-system-api.onrender.com/api/tickets \
  -H "Authorization: Bearer <token>"
```

---

### 4. Get All Tickets
Get all tickets (for agents to see unassigned tickets)

```
GET /tickets/all
Authorization: Bearer <token>
Role Required: AGENT
```

**Query Parameters:** None

**Response:** 200 OK
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Cannot login to my account",
    "status": "OPEN",
    "customerId": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "assignedAgentId": null,
    "isReassigned": false,
    "createdAt": "2024-03-15T10:30:00Z",
    "updatedAt": "2024-03-15T10:30:00Z"
  }
]
```

**Error Responses:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only AGENT role can access

**Example:**
```bash
curl -X GET https://support-ticket-system-api.onrender.com/api/tickets/all \
  -H "Authorization: Bearer <token>"
```

---

### 5. Update Ticket Status
Update the status of a ticket (Agent only)

```
PATCH /tickets/:id/status
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT
```

**URL Parameters:**
- `id` (string, required): Ticket ID (MongoDB ObjectId)

**Request Body:**
```json
{
  "status": "IN_PROGRESS"
}
```

**Valid Status Values:**
- `OPEN` - Newly created, unassigned
- `IN_PROGRESS` - Assigned to agent, being worked on
- `RESOLVED` - Issue resolved, awaiting closure
- `CLOSED` - Ticket closed

**Response:** 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "title": "Cannot login to my account",
  "description": "I keep getting an error message when I try to login",
  "status": "IN_PROGRESS",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": "507f1f77bcf86cd799439012",
  "isReassigned": false,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T11:50:00Z"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid status value
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only assigned agent can update status
- `404 Not Found`: Ticket not found
- `500 Internal Server Error`: Server error

**Example:**
```bash
curl -X PATCH https://support-ticket-system-api.onrender.com/api/tickets/507f1f77bcf86cd799439014/status \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

---

### 6. Reassign Ticket (One-Time Only)
Reassign ticket to another agent (can only be done once)

```
PATCH /tickets/:id/reassign
Authorization: Bearer <token>
Content-Type: application/json
Role Required: AGENT
```

**URL Parameters:**
- `id` (string, required): Ticket ID (MongoDB ObjectId)

**Request Body:**
```json
{
  "toAgentId": "507f1f77bcf86cd799439015"
}
```

**Parameters:**
- `toAgentId` (string, required): MongoDB ObjectId of target agent

**Response:** 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "title": "Cannot login to my account",
  "description": "I keep getting an error message when I try to login",
  "status": "IN_PROGRESS",
  "customerId": "507f1f77bcf86cd799439011",
  "assignedAgentId": "507f1f77bcf86cd799439015",
  "isReassigned": true,
  "createdAt": "2024-03-15T10:30:00Z",
  "updatedAt": "2024-03-15T12:00:00Z"
}
```

**Error Responses:**
- `400 Bad Request`: Ticket already reassigned (one-time limit)
- `400 Bad Request`: toAgentId is required
- `400 Bad Request`: Invalid target agent
- `400 Bad Request`: Agent already assigned to this ticket
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Only assigned agent can reassign
- `404 Not Found`: Ticket not found
- `500 Internal Server Error`: Server error

**Important Notes:**
- Tickets can be reassigned **only once**
- After reassignment, `isReassigned` is set to `true`
- Cannot reassign back to the same agent
- Only the currently assigned agent can reassign

**Example:**
```bash
curl -X PATCH https://support-ticket-system-api.onrender.com/api/tickets/507f1f77bcf86cd799439014/reassign \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "toAgentId": "507f1f77bcf86cd799439015"
  }'
```

---

## 📊 Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Request successful | GET successful |
| 201 | Created - Resource created | POST successful |
| 400 | Bad Request - Invalid data | Missing required field |
| 401 | Unauthorized - No/invalid token | Token expired |
| 403 | Forbidden - Insufficient permissions | Wrong role |
| 404 | Not Found - Resource doesn't exist | Ticket not found |
| 500 | Server Error - Internal error | Database connection failed |

---

## 🔄 Request/Response Examples

### Complete Flow Example

**1. Register as Customer**
```bash
POST /api/auth/register
{
  "name": "Alice Customer",
  "email": "alice@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}
```
Response includes token: `TOKEN_ALICE`

**2. Register as Agent**
```bash
POST /api/auth/register
{
  "name": "Bob Agent",
  "email": "bob@example.com",
  "password": "password123",
  "role": "AGENT"
}
```
Response includes token: `TOKEN_BOB`

**3. Customer Creates Ticket**
```bash
POST /api/tickets
Authorization: Bearer TOKEN_ALICE
{
  "title": "Password Reset Needed",
  "description": "I forgot my password"
}
```
Response includes ticket ID: `TICKET_123`

**4. Agent Views All Tickets**
```bash
GET /api/tickets/all
Authorization: Bearer TOKEN_BOB
```
Response includes unassigned tickets including `TICKET_123`

**5. Agent Reassigns Ticket to Self**
```bash
PATCH /api/tickets/TICKET_123/reassign
Authorization: Bearer TOKEN_BOB
{
  "toAgentId": "BOB_ID"
}
```

**6. Agent Updates Status**
```bash
PATCH /api/tickets/TICKET_123/status
Authorization: Bearer TOKEN_BOB
{
  "status": "IN_PROGRESS"
}
```

**7. Customer Views Their Tickets**
```bash
GET /api/tickets/my
Authorization: Bearer TOKEN_ALICE
```
Shows ticket is now `IN_PROGRESS` with Bob assigned

---

## 🛡️ Security & Best Practices

1. **Always use HTTPS** in production
2. **Store token securely** - Use localStorage or secure cookie
3. **Include token in every request** to protected endpoints
4. **Handle token expiration** - Redirect to login after 401 error
5. **Validate input** on client side before sending
6. **Never expose JWT_SECRET** - Keep on server only
7. **Use environment variables** for sensitive data
8. **Implement rate limiting** on auth endpoints (recommended)
9. **Log security events** - Failed logins, suspicious activity
10. **Rotate JWT_SECRET** periodically in production

---

## 🧪 Testing with curl

### Quick Test Script
```bash
#!/bin/bash
BASE_URL="https://support-ticket-system-api.onrender.com/api"

# Register customer
echo "Registering customer..."
CUSTOMER=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Customer","email":"test@test.com","password":"pass123","role":"CUSTOMER"}')
TOKEN=$(echo $CUSTOMER | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

# Create ticket
echo "Creating ticket..."
curl -s -X POST $BASE_URL/tickets \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Test ticket"}'

echo "✅ Test complete!"
```

---

**API Documentation Complete!** 📚

For more information, refer to the main README.md file.
