# 🏨 Smart Hostel Management System

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-API-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![License](https://img.shields.io/badge/License-MIT-blue)

A comprehensive web-based hostel management solution designed to streamline hostel operations, improve communication, and provide efficient management of students, rooms, payments, complaints, and leave requests. The system supports multiple user roles with role-based access control and real-time data management.

---

## 🌐 Live Demo

🔗 [https://your-live-demo-link.com](http://localhost:5177/)

---

## 📖 Overview

The Smart Hostel Management System digitizes hostel administration by providing a centralized platform for managing hostel operations. It enables administrators, wardens, and students to interact through a secure and user-friendly interface.

### ✨ Key Highlights

- Multi-role authentication system
- Room allocation and occupancy tracking
- Student profile management
- Electricity usage monitoring
- Complaint registration and tracking
- Payment and fee management
- Leave request approval workflow
- Responsive and modern UI
- Secure backend APIs

---

# 🚀 Features

## 🏠 Room Management

- Add, update, and delete rooms
- Room occupancy tracking
- Room allocation and deallocation
- Available room monitoring
- Hostel block management

## 👨‍🎓 Student Management

- Student registration and onboarding
- Profile management
- Hostel room assignment
- Student search and filtering
- Student status tracking

## ⚡ Electricity Monitoring

- Meter reading management
- Monthly electricity consumption tracking
- Electricity bill generation
- Usage reports and analytics

## 🛠 Complaint Management

- Submit hostel complaints
- Complaint status tracking
- Warden response management
- Resolution history

## 💰 Payment Tracking

- Hostel fee management
- Payment history
- Due amount tracking
- Receipt generation

## 📝 Leave Request Management

- Apply for leave
- Leave approval workflow
- Leave history tracking
- Warden verification

---

# 👥 User Roles & Permissions

| Feature | Admin | Warden | Student |
|----------|--------|---------|----------|
| Dashboard Access | ✅ | ✅ | ✅ |
| Manage Rooms | ✅ | ✅ | ❌ |
| Manage Students | ✅ | ✅ | ❌ |
| View Student Records | ✅ | ✅ | Limited |
| Manage Complaints | ✅ | ✅ | Create/View |
| Manage Payments | ✅ | ❌ | View |
| Electricity Monitoring | ✅ | ✅ | View |
| Approve Leave Requests | ✅ | ✅ | ❌ |
| Apply Leave | ❌ | ❌ | ✅ |
| Manage Users | ✅ | ❌ | ❌ |

---

# 🛠 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- React Router
- Axios

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose ODM

## Authentication

- JWT (JSON Web Tokens)
- Role-Based Access Control (RBAC)

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/smart-hostel-management-system.git
cd smart-hostel-management-system

2. Install Dependencies
Frontend
cd client
npm install
Backend
cd server
npm install
3. Configure Environment Variables

Create a .env file inside the server folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
4. Run Application
Start Backend
cd server
npm run dev
Start Frontend
cd client
npm start
📂 Project Structure
Smart-Hostel-Management-System/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
🗄 Database Schema
ER Diagram
+-----------+       +----------+
| STUDENTS  |-------| ROOMS    |
+-----------+       +----------+
      |
      |
      |
+-------------+
| COMPLAINTS  |
+-------------+
      |
      |
+-------------+
| PAYMENTS    |
+-------------+
      |
      |
+-------------+
| LEAVE_REQ   |
+-------------+
Relational Schema
Students(
    student_id,
    name,
    email,
    phone,
    room_id
);

Rooms(
    room_id,
    room_number,
    capacity,
    occupied
);

Complaints(
    complaint_id,
    student_id,
    title,
    description,
    status
);

Payments(
    payment_id,
    student_id,
    amount,
    payment_date
);

LeaveRequests(
    leave_id,
    student_id,
    start_date,
    end_date,
    status
);
Entity Relationships
Entity	Relationship
Student → Room	Many-to-One
Student → Complaint	One-to-Many
Student → Payment	One-to-Many
Student → Leave Request	One-to-Many
🔐 Demo Credentials
👨‍💼 Admin
Email: admin@hostel.com
Password: admin123
🏢 Warden
Email: warden@hostel.com
Password: warden123
👨‍🎓 Student
Email: student@hostel.com
Password: student123



⚙️ Configuration
Environment Variables
Variable	Description
PORT	Server Port
MONGO_URI	MongoDB Connection String
JWT_SECRET	JWT Secret Key
🤝 Contributing

Contributions are welcome!

Steps:
Fork the repository
Create a feature branch
git checkout -b feature/new-feature
Commit changes
git commit -m "Added new feature"
Push branch
git push origin feature/new-feature
Create Pull Request
📜 License

This project is licensed under the MIT License.

💬 Support

For issues, feature requests, or suggestions:

Create an Issue on GitHub
Contact the project maintainer
