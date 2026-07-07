# Setup Guide - Hotel Booking System

## 📦 Project Structure Overview

This is a **monorepo** with two independent applications:

```
hotel-booking-system/
├── ui/    → React Frontend Application
├── api/   → Express REST API (Template)
└── package.json → Monorepo configuration
```

## 🚀 Quick Start

### Option 1: Run Frontend Only (Current)

```bash
# Navigate to frontend
cd ui

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend available at: **http://localhost:5176/**

### Option 2: Run Both (When API is Ready)

```bash
# From root directory
npm install
npm run dev:all
```

This will run both:
- UI on **http://localhost:5176/**
- API on **http://localhost:3000/**

### Option 3: Build Production

```bash
# Build both applications
npm run build

# Run production builds
npm start:ui    # Serve frontend
npm start:api   # Start API
```

## 🛠 Frontend (UI) Setup

```bash
cd ui

# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview

# Linting
npm run lint
```

## 🔧 Backend (API) Setup

### Installation

```bash
cd api

npm install
```

### Configuration

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` and set:
- `PORT=3000`
- `DB_URI=mongodb://localhost:27017/hotel-booking`
- `JWT_SECRET=your_secret_key`
- `CORS_ORIGIN=http://localhost:5176`

### Running

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## 📝 Demo Credentials

### Customer
- Email: `guest@hotel.com`
- Password: `password123`

### Staff
- Email: `staff@hotel.com`
- Password: `password123`

Contact: **+47 93946922**

## 🔄 Development Workflow

### Adding Dependencies to Frontend

```bash
cd ui
npm install package-name
```

### Adding Dependencies to Backend

```bash
cd api
npm install package-name
```

## 📚 API Documentation

See [api/README.md](api/README.md) for complete API specification and endpoints.

## 🗂 File Structure

### Frontend (`ui/`)

```
ui/
├── src/
│   ├── components/     # React components
│   │   ├── common/     # Shared components (Header, Footer, etc)
│   │   ├── auth/       # Login component
│   │   ├── customer/   # Customer portal components
│   │   └── staff/      # Staff portal components
│   ├── context/        # React Context (Auth, Booking, Room)
│   ├── services/       # Business logic (RoomService, BookingService)
│   ├── types/          # TypeScript interfaces
│   ├── utils/          # Helper functions
│   └── App.tsx         # Main app component
├── public/             # Static assets
├── package.json
├── vite.config.ts
└── tsconfig.json
```

### Backend (`api/`)

```
api/
├── src/
│   ├── routes/         # API endpoints (to be created)
│   │   ├── auth.ts
│   │   ├── rooms.ts
│   │   ├── bookings.ts
│   │   └── dashboard.ts
│   ├── controllers/    # Business logic (to be created)
│   ├── models/         # Database models (to be created)
│   ├── middleware/     # Authentication, validation (to be created)
│   └── index.ts        # Express setup & entry point
├── package.json
├── tsconfig.json
└── .env.example
```

## 🔐 Security Notes

- ✅ Demo credentials are hardcoded (demo only)
- ❌ Never commit `.env` file to git
- ❌ Never commit actual credentials to git
- ✅ Use environment variables for sensitive data
- ✅ Implement JWT for production authentication

## 🐛 Troubleshooting

### Port Already in Use

If port 5176 is in use, Vite will automatically try the next port (5177, 5178, etc.)

### Dependencies Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Issues

Make sure:
1. Frontend CORS_ORIGIN matches API config
2. API is running on the correct port
3. Endpoints are properly configured

## 📝 Next Steps

1. ✅ Frontend is complete and ready
2. ⏳ Implement backend API (see `api/README.md`)
3. ⏳ Connect frontend to backend endpoints
4. ⏳ Implement database (MongoDB recommended)
5. ⏳ Add authentication middleware
6. ⏳ Deploy to production

## 🤝 Support

Contact: **+47 93946922**

---

**Last Updated:** July 5, 2026
