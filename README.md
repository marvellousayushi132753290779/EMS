# Employee Management System (EMS)

A full-stack Employee Management System built with **React (Vite + Tailwind CSS)**, **Node.js + Express**, and **MongoDB**, configured for multi-service deployment on **Vercel**.

**Live Demo:** https://ems-two-wine.vercel.app/

## Features

- **Authentication & Role-Based Access:** JWT authentication for Admin and Employee roles, plus Forgot Password & Reset Password flows.
- **Admin Dashboard:** Summary metrics (total employees, departments, monthly salary, leave status breakdown).
- **Employee Management:** Add, view, edit, and filter employees with profile images and department assignment.
- **Department Management:** Create, list, edit, and manage company departments.
- **Attendance Tracking:** Daily attendance marking (`Present`, `Absent`, `Sick`, `Leave`) and attendance reports.
- **Leave Management:** Employees can apply for leaves; Admins can review, approve, or reject leave requests.
- **Salary Management:** Add and view employee salary records.
- **Account Settings:** Change password and view account details.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7, Axios, React Data Table Component
- **Backend:** Express 5, Mongoose 8, JWT (`jsonwebtoken`), `bcrypt`, `multer`, `nodemailer`, `cors`
- **Database:** MongoDB / MongoDB Atlas
- **Deployment:** Vercel Services (`frontend` + `server`)

## Project Structure

```text
EMS/
├── api/            # Serverless entrypoint wrapper
├── frontend/       # React + Vite client application
├── server/         # Express + Mongoose REST API
│   ├── controllers/
│   ├── db/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
└── vercel.json     # Vercel multi-service & SPA rewrite configuration
```

## Local Development

### 1. Backend Setup
```bash
cd server
npm install
```
Create or update `server/.env`:
```env
PORT=5000
MONGODB_URL=mongodb+srv://marvellousayushi:<db_password>@cluster1.nqpnplm.mongodb.net/attendance
JWT_KEY=your_jwt_secret
FRONTEND_URL=https://ems-two-wine.vercel.app
```
Start the server:
```bash
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The app will run at `http://localhost:5173` and connect to `http://localhost:5000` in development mode.

## Vercel Deployment

The repository includes a root [vercel.json](./vercel.json) configured for Vercel Services (`frontend` + `server`).

Set the following **Environment Variables** in your Vercel Project Settings:
- `MONGODB_URL` — MongoDB Atlas connection string
- `JWT_KEY` — Secret key for signing JWT tokens
- `FRONTEND_URL` — Your deployed Vercel URL (e.g. `https://ems-two-wine.vercel.app`)
