# Smart Hostel Management System

A full-stack starter project for hostel administration using:
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- React + Vite
- Responsive dashboard UI

## Features
- Admin / warden / student authentication
- Student management
- Room and bed allocation
- Complaint management
- Fee/payment records
- Attendance records
- Visitor records
- Notices
- Dashboard statistics
- REST API

## Run

### Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:5173 and API on http://localhost:5000.

## Default workflow
1. Register an admin through POST /api/auth/register.
2. Login and store the JWT in the frontend.
3. Create rooms, students, complaints, notices, etc.

This is an academic/project-ready foundation. Before production deployment, add stronger validation, rate limiting, audit logging, refresh tokens, secure cookie configuration, email/SMS integration, and a payment gateway.
