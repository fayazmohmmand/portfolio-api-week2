# Portfolio Management API

**Week 1 Task — Backend Development Internship | Codiora Software House**
**Author:** Fayaz Ahmad | FAK Security Labs

---

## Overview

A RESTful backend API for managing a developer's portfolio. Built with **Node.js + Express**, it handles user authentication (JWT) and full CRUD operations on portfolio projects.

---

## Tech Stack

| Layer        | Technology            |
|--------------|-----------------------|
| Runtime      | Node.js               |
| Framework    | Express.js            |
| Auth         | JWT (jsonwebtoken)    |
| Passwords    | bcryptjs (hashing)    |
| Data Store   | In-Memory (Week 1)    |
| IDs          | UUID v4               |

---

## Project Structure

```
portfolio-api/
├── app.js                         # Entry point
├── .env.example                   # Environment variables template
├── package.json
└── src/
    ├── middleware/
    │   └── auth.js                # JWT authentication middleware
    ├── controllers/
    │   ├── authController.js      # Register, Login, Get Profile
    │   └── projectController.js   # Add, Edit, Delete, Get projects
    ├── routes/
    │   ├── auth.js                # /api/auth routes
    │   └── projects.js            # /api/projects routes
    └── models/
        └── store.js               # In-memory data store
```

---

## Setup & Run

```bash
# 1. Clone / extract project
# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env and set JWT_SECRET

# 4. Start server
npm start
# Server runs on http://localhost:3000
```

---

## API Endpoints

### Authentication

| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| POST   | /api/auth/register    | Public  | Register a new user      |
| POST   | /api/auth/login       | Public  | Login and receive JWT    |
| GET    | /api/auth/me          | Private | Get logged-in user info  |

### Projects

| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| GET    | /api/projects         | Private | Get all my projects      |
| GET    | /api/projects/:id     | Private | Get single project       |
| POST   | /api/projects         | Private | Add a new project        |
| PUT    | /api/projects/:id     | Private | Edit a project           |
| DELETE | /api/projects/:id     | Private | Delete a project         |

> **Private routes** require an `Authorization: Bearer <token>` header.

---

## Sample Requests

### Register
```json
POST /api/auth/register
{
  "name": "Fayaz Ahmad",
  "email": "fayaz@example.com",
  "password": "securepass123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "fayaz@example.com",
  "password": "securepass123"
}
```
**Response includes a JWT token** — use it in subsequent requests.

### Add Project
```json
POST /api/projects
Authorization: Bearer <token>

{
  "title": "Red Team vs Blue Team Lab",
  "description": "SIEM detection lab using Wazuh 4.7.5 and MITRE ATT&CK framework",
  "techStack": ["Kali Linux", "Wazuh", "Sysmon", "Windows 10"],
  "githubUrl": "https://github.com/fayazmohmmand/rtbt-lab",
  "liveUrl": "",
  "status": "completed"
}
```

### Edit Project
```json
PUT /api/projects/:id
Authorization: Bearer <token>

{
  "status": "completed",
  "liveUrl": "https://demo.fak-labs.io"
}
```

---

## Project Fields

| Field       | Type     | Required | Description                              |
|-------------|----------|----------|------------------------------------------|
| title       | string   | ✅       | Project title                            |
| description | string   | ✅       | Project description                      |
| techStack   | string[] | ❌       | Technologies used                        |
| githubUrl   | string   | ❌       | GitHub repository URL                    |
| liveUrl     | string   | ❌       | Live demo URL                            |
| status      | string   | ❌       | `completed` / `in-progress` / `planned`  |

---

## Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Authentication via **JWT** (7-day expiry)
- Users can only access their **own projects** (authorization check)
- Input validation on all endpoints

---

## Future Improvements (Week 2+)

- [ ] Connect to MongoDB or PostgreSQL for persistent storage
- [ ] Add pagination and search/filter on projects
- [ ] Profile update endpoint
- [ ] File upload for project thumbnails
- [ ] Rate limiting and helmet.js for security headers
