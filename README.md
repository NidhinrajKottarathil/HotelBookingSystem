# Hotel Booking System

A comprehensive hotel booking platform with both customer and staff interfaces, built with React, TypeScript, and Material-UI.

## 📁 Project Structure

```
hotel-booking-system/
├── ui/                    # Frontend application (React + TypeScript + Vite)
│   ├── src/              # React source code
│   ├── public/           # Static assets
│   ├── package.json      # UI dependencies
│   ├── vite.config.ts    # Vite configuration
│   └── tsconfig.json     # TypeScript configuration
│
├── api/                  # Backend REST API (to be implemented)
│   ├── src/
│   ├── package.json
│   └── README.md
│
└── README.md            # This file
```

## 🚀 Getting Started

### Frontend (UI)

```bash
cd ui
npm install
npm run dev
```

The UI will be available at `http://localhost:5176/`

### Backend (API)

```bash
cd api
npm install
npm run dev
```

The API will be available at `http://localhost:3000/` (configure as needed)

## 🔐 Demo Credentials

### Customer
- Email: `guest@hotel.com`
- Password: `password123`

### Staff
- Email: `staff@hotel.com`
- Password: `password123`

Contact: +47 93946922

## 📋 Features

### Customer Portal
- Search available rooms
- Browse room availability
- View room details and pricing
- Make bookings

### Staff Portal
- Room dashboard with real-time statistics
- Booking management
- Room status tracking (Available, Occupied, Maintenance)
- Occupancy rate monitoring

## 🛠 Tech Stack

### Frontend
- React 18
- TypeScript
- Vite 4.5
- Material-UI v5
- Emotion (CSS-in-JS)

### Backend (To be implemented)
- Node.js / Express (recommended)
- Database (PostgreSQL/MongoDB)
- JWT for authentication
- RESTful API

## 📝 Notes

- Demo credentials are currently hardcoded in the frontend
- These will be configured via backend API when REST API is implemented
- All user sessions are persisted via localStorage
- The system supports both Customer and Staff roles with different interfaces

## 🔄 Integration Plan

When implementing the backend API:

1. Replace hardcoded credentials with API authentication endpoint
2. Implement `POST /api/auth/login` for credential validation
3. Return JWT tokens for authenticated requests
4. Update frontend to use API endpoints for all data operations
5. Configure CORS for frontend-backend communication

---

**Contact:** +47 93946922
