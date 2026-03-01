# Collaborative Whiteboard (Full Stack)

A full-stack whiteboard application with authentication, personal/shared canvases, and real-time board sync + autosave.

This repository contains:

- `WhiteBoard-main` → React + Vite frontend
- `AuthAuth` → Node.js + Express + MongoDB backend

---

## 1) Project Overview

This project allows users to:

- Register and log in securely
- Create and manage personal canvases
- Open a specific canvas and collaborate in real time
- Share canvases with other users by email
- Draw with multiple tools (brush, line, rectangle, circle, arrow, text, eraser)
- Undo/redo actions and download the board as an image

It is designed as a practical portfolio project that demonstrates real product flows: auth, routing guards, CRUD APIs, socket communication, and polished UI.

---

## 2) Key Features

### Authentication & Access

- User registration and login with JWT-based auth
- Protected API routes for canvas operations
- Frontend route guarding for authenticated views
- Public quickboard mode for guests

### Canvas Management

- Create new canvas
- List all canvases available to the user
- Open a canvas by ID
- Update/save canvas elements
- Delete own canvases
- Share canvas with another user via email

### Real-Time Collaboration

- Socket room join/leave per canvas
- Live board synchronization (`boardChange` → `boardSync`)
- Server-side autosave of the latest board state

### Drawing Experience

- Drawing tools: brush, line, rectangle, circle, arrow, text, eraser
- Style controls: stroke color, fill color, stroke/brush size
- Undo/redo support
- Download board as JPG

### UI/UX

- Responsive layouts (dashboard + whiteboard controls)
- Clear top indicators in board mode (board info + autosave)
- Consistent typography and modern styling

---

## 3) Tech Stack

### Frontend (`WhiteBoard-main`)

- React 19
- React Router DOM
- Vite
- Axios
- Socket.IO Client
- React Toastify
- React Icons
- Classnames
- Rough.js
- Perfect Freehand

### Backend (`AuthAuth`)

- Node.js
- Express
- MongoDB + Mongoose
- Socket.IO
- JSON Web Token (`jsonwebtoken`)
- bcryptjs
- express-validator
- CORS
- dotenv

---

## 4) Architecture (High Level)

### Frontend

- Component-based UI for board, toolbar, toolbox, auth pages, and dashboard
- Context API for auth state and board/tool state
- Route-driven experience:
    - guest quickboard
    - authenticated dashboard
    - authenticated specific canvas mode

### Backend

- REST APIs for auth and canvas CRUD/share
- JWT middleware for protected endpoints
- Socket.IO layer for collaboration and autosave on board updates
- MongoDB persistence for users and canvas data

---

## 5) Folder Structure

```text
mixProject/
├── AuthAuth/
│   ├── controllers/
│   ├── db/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
├── WhiteBoard-main/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── Components/
│   │   ├── pages/
│   │   ├── Store/
│   │   ├── Utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── global.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 6) API Summary

Base URL: `http://localhost:8082`

### Auth

- `POST /register` → create account
- `POST /login` → login and get token
- `GET /home` → protected sample user home

### Canvas (protected)

- `GET /canvases` → list user-related canvases
- `POST /canvases` → create canvas
- `GET /canvases/:id` → load canvas by id
- `PUT /canvases/:id` → update elements
- `DELETE /canvases/:id` → delete canvas
- `PUT /canvases/share/:id` → share with email

Auth header format:

`Authorization: Bearer <token>`

---

## 7) Socket Events

Backend runs Socket.IO on the same server (`:8082`).

- `joinCanvasRoom` (client → server)
- `leaveCanvasRoom` (client → server)
- `boardChange` (client → server)
- `boardSync` (server → other room clients)
- `canvasShared` (server broadcast)

---

## 8) Local Setup

## Prerequisites

- Node.js 18+ recommended
- MongoDB connection string

### Environment Variables (Backend)

Create `AuthAuth/.env`:

```env
MONGODB_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
PORT=8082
```

### Install Dependencies

From each project folder:

```bash
cd AuthAuth
npm install

cd ../WhiteBoard-main
npm install
```

### Run the Project

Use two terminals:

Terminal 1 (backend):

```bash
cd AuthAuth
npm run dev
```

Terminal 2 (frontend):

```bash
cd WhiteBoard-main
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:8082`

---

## 9) Why This Project Is Interview-Ready

This project demonstrates:

- End-to-end full-stack flow (UI ↔ API ↔ DB)
- Secure auth and protected routes
- Real-time systems with socket rooms
- Autosave and collaboration patterns
- Practical state management and route control in React
- Product-focused UX improvements and responsive design

You can explain both implementation depth (controllers, middleware, sockets) and user experience decisions (quickboard guest mode, dashboard management, autosave indicators).

---
---

## 10) Screenshots

### QuickBoard (Guest Mode)

![QuickBoard](screenshots/quickboard.png)

---

### Drawing Tools

![Drawing](screenshots/drawing.png)

---

### Login Page

![Login](screenshots/login.png)

---

### Dashboard

![Dashboard](screenshots/dashboard.png)

---

### Share Canvas

![Share](screenshots/share.png)

---

### Canvas Board

![Canvas](screenshots/canvas.png)

---



---

## 11) Author Notes

This repository is a learning + portfolio project focused on practical backend/frontend integration and real-time collaboration fundamentals.
