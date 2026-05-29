# Talkzone

Talkzone is a real-time chat application built with a Node.js/Express backend, MongoDB database, and a React + Vite frontend. It supports user registration, login, one-on-one chat, and group chat functionality using Socket.IO.

## Features

- User registration and login
- JWT-based authentication
- Real-time direct messaging
- Real-time group chat
- MongoDB data storage via Mongoose
- Separate backend and frontend apps

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, Socket.IO
- Frontend: React, Vite, React Router, Axios, Socket.IO client, Tailwind CSS

## Screenshots

### Login Page
![Login Page](screenshots/LoginPage.png)

### Register Page
![Register Page](screenshots/RegisterPage.png)

### Chat Demo (Direct Messaging)
![Chat Demo](screenshots/ChatDemo.png)

### Group Creation
![Group Creation](screenshots/GroupCreation.png)

### Group Chat
![Group Chat](screenshots/GroupChat.png)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally on `mongodb://localhost:27017`

### Backend Setup

1. Open a terminal in `backend`
2. Install packages:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
4. The backend runs on `http://localhost:5000`

### Frontend Setup

1. Open a terminal in `frontend`
2. Install packages:
   ```bash
   npm install
   ```
3. Start the frontend app:
   ```bash
   npm run dev
   ```
4. The frontend runs on `http://localhost:5173`

## API Endpoints

- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - Login user and receive JWT
- `GET /api/chat` - Get chat data
- `POST /api/chat` - Create or access a chat
- `GET /api/groups` - Get groups
- `POST /api/groups` - Create a group

## Notes

- The backend is configured to connect to a local MongoDB instance at `mongodb://localhost:27017/chat-app`.
- Socket.IO is configured to allow connections from `http://localhost:5173`.

## Folder Structure

- `backend/` - server, routes, controllers, models, and Socket.IO logic
- `frontend/` - React app and UI components
- `screenshots/` - project screenshot assets

---

## 👨‍💻 Author

### Abhi Jain

Passionate Full Stack Developer and Data Engineering Enthusiast with experience in building scalable web applications, real-time communication systems, and data-driven solutions.

- 🎓 B.Tech Graduate
- 🎯 PG-Diploma in Big Data Analytics (CDAC DBDA)
- 💻 Skilled in Full Stack Development, Data Engineering, and Cloud Technologies
- 🚀 Interested in Software Development, Data Analytics, Machine Learning, and Big Data Solutions

---

## 📬 Contact

Feel free to reach out for collaborations, job opportunities, or project discussions.

- 📧 Email: abhijainaj2612@gmail.com
- 💼 LinkedIn: https://www.linkedin.com/in/abhi-jain-5758b12b2/
- 🐙 GitHub: https://github.com/abhijainaj2612
- 📍 Location: Madhya Pradesh, India

---
