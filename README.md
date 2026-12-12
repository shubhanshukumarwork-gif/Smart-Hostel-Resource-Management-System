# 🏨 Smart Hostel Management System

A full-stack web-based hostel management solution designed to simplify hostel administration and improve communication between administrators, wardens, and students.

## 🚀 Key Features

- Multi-role authentication (Admin, Warden, Student)
- Student registration and profile management
- Room and bed allocation
- Room occupancy tracking
- Complaint registration and tracking
- Hostel fee and payment management
- Electricity usage monitoring
- Leave request and approval workflow
- Attendance and visitor records
- Notices and announcements
- Dashboard statistics
- Responsive user interface
- Secure REST APIs

## 🛠 Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- JWT Authentication

**Database**
- MongoDB
- Mongoose

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shubhanshukumarwork-gif/Smart-Hostel-Resource-Management-System.git
cd smart-hostel-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd ~/Desktop/smart-hostel-management-system/frontend
npm install
npm run dev
```

The frontend will run at the local URL shown by Vite in your terminal.

## 📂 Project Structure

```text
smart-hostel-management-system/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

## 👥 User Roles

| Feature | Admin | Warden | Student |
|---|---|---|---|
| Dashboard | Yes | Yes | Yes |
| Manage Rooms | Yes | Yes | No |
| Manage Students | Yes | Yes | No |
| Submit Complaints | No | No | Yes |
| Manage Complaints | Yes | Yes | No |
| View Payments | Yes | No | Yes |
| Manage Payments | Yes | No | No |
| Apply for Leave | No | No | Yes |
| Approve Leave | Yes | Yes | No |

## 🔐 Security

- JWT-based authentication
- Role-based access control
- Environment variables for sensitive configuration

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 📜 License

This project is licensed under the MIT License.