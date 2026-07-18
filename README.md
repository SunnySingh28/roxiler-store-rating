# ⭐ Store Rating System

A Full Stack Store Rating System built using **React.js, Express.js and MySQL**. The application allows users to rate stores, while Admins and Store Owners have dedicated dashboards with role-based access.

---

# Tech Stack

# Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS

# Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs

# Database
- MySQL

---

# Features

# Admin

- Secure Login
- Dashboard Statistics
- Add Users
- Add Stores
- View All Users
- View All Stores
- View User Details
- Search & Filter Users
- Search & Filter Stores
- Ascending / Descending Sorting
- Change Password
- Logout

---

# User

- Register
- Login
- Change Password
- View All Stores
- Search Stores
- Submit Rating
- Update Rating
- Logout

---

# Store Owner

- Login
- Change Password
- View Average Rating
- View Users Who Rated Store
- Logout

---

# Authentication

- JWT Authentication
- Protected Routes
- Role Based Access Control
- Password Hashing using bcrypt

---

# Form Validations

- Name (20–60 Characters)
- Address (Maximum 400 Characters)
- Valid Email
- Strong Password
- Rating (1–5)

---

# Project Structure

```
Frontend
│
├── src
│   ├── api
│   ├── components
│   ├── context
│   ├── pages
│   └── App.jsx

Backend
│
├── config
├── controllers
├── middleware
├── models
├── routes
└── server.js
```

---

# Installation

# Backend

```bash
cd backend
npm install
npm start
```

# Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Environment Variables

Backend `.env`

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating

JWT_SECRET=your_secret
```

---



# Screenshots

![Login Page](screenshots/login.png)


![Signup Page](screenshots/signup.png)


![Admin Dashboard](screenshots/admin-dashboard.png)


![Owner Dashboard](screenshots/owner-dashboard.png)


![User Dashboard](screenshots/user-dashboard.png)


#  Author

Rajiv Ranjan