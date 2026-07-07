# Hotel Booking System - React Frontend

A comprehensive hotel booking management system built with React and TypeScript. This project provides both customer-facing booking features and staff management dashboards. The system is designed with a complete service layer ready for backend REST API integration.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (runs on http://127.0.0.1:5173/)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── common/           # Shared UI components (Header, Footer, Spinner, Alert)
│   ├── customer/         # Customer-facing components (RoomSearch, RoomAvailability)
│   └── staff/            # Staff dashboard components (RoomDashboard, BookingsManagement)
├── context/              # React Context providers (Auth, Booking, Room)
├── hooks/                # Custom React hooks (useBookingFlow, useRoomSearch)
├── services/             # Business logic layer
│   ├── RoomService       # Room management operations
│   ├── BookingService    # Booking operations
│   ├── CustomerService   # Customer management
│   ├── LoyaltyService    # Loyalty program operations
│   └── AuditService      # Audit logging
├── types/                # TypeScript type definitions
├── utils/                # Utility functions (date, validation, price calculations)
└── App.tsx               # Main application component
```

## Features Implemented

### Service Layer (Business Logic)

#### RoomService
- Get all rooms or by category
- Search available rooms with criteria (date range, capacity, category)
- Update room status
- Get room statistics

#### BookingService
- Create, retrieve, and manage bookings
- Validate booking data
- Check room availability for date ranges
- Confirm, check-in, check-out, and cancel bookings
- Calculate booking prices
- Get booking statistics

#### CustomerService
- Create and manage customer profiles
- Validate customer information
- Retrieve customers by ID or email
- Update customer details

#### LoyaltyService
- Create loyalty members
- Manage loyalty points and tiers
- Track member stays and spending
- Calculate tier upgrades/downgrades
- Get tier upgrade progress

#### AuditService
- Log all system actions
- Track entity changes
- Generate audit reports
- Identify suspicious activities
- Retrieve audit logs by entity, user, action, or date range

### State Management

#### AuthContext
- User authentication state
- User role management (CUSTOMER/STAFF)
- Login/logout functionality

#### BookingContext
- Manage active bookings
- Track current booking in progress
- Customer booking history

#### RoomContext
- Room inventory state
- Available rooms display
- Room updates

### Custom Hooks

#### useBookingFlow
- Multi-step booking workflow management
- Form validation at each step
- Booking data persistence

#### useRoomSearch
- Room search with filtering
- Date range validation
- Search results management

### Utility Functions

#### DateUtils
- Date formatting and calculations
- Night counting for bookings
- Date range overlap detection
- Past date validation

#### ValidationUtils
- Email, phone, postal code validation
- Password strength checking
- Credit card validation
- Name validation

#### PriceUtils
- Currency formatting
- Discount calculations
- Tax application
- Price calculations

### UI Components

#### Common Components
- **Header**: Top navigation with user info
- **Footer**: Site footer with links
- **Spinner**: Loading indicator
- **Alert**: Message display (success, error, warning, info)

#### Customer Components
- **RoomSearch**: Search form for room availability
- **RoomAvailability**: Display available rooms with pricing

#### Staff Components
- **RoomDashboard**: Real-time room status overview
- **BookingsManagement**: Table for managing bookings with actions

## Type Definitions

### Core Types
- **Room**: Room information and status
- **Booking**: Booking details and lifecycle
- **Customer**: Customer profile and contact info
- **Hotel**: Hotel information
- **LoyaltyMember**: Loyalty program membership
- **AuditLog**: Action logging and tracking
- **UserSession**: Active user information

### Enums
- **RoomCategory**: SINGLE, DOUBLE, SUITE, DELUXE, STUDIO
- **RoomStatus**: AVAILABLE, OCCUPIED, MAINTENANCE, BLOCKED
- **BookingStatus**: PENDING, CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED, NO_SHOW
- **BookingSource**: WEBSITE, THIRD_PARTY, RECEPTION
- **LoyaltyTier**: BRONZE, SILVER, GOLD, PLATINUM
- **AuditAction**: CREATED, UPDATED, DELETED, CHECKED_IN, etc.

## Getting Started

### Prerequisites
- Node.js v16+ (or v18+ recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server (runs on http://127.0.0.1:5173/)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Technology Stack

- **React 18**: UI library
- **TypeScript**: Type safety and strong typing
- **Vite**: Fast build tool and development server
- **Native CSS**: Custom CSS utility classes (similar to Tailwind)
- **React Context API**: State management

## Key Architectural Decisions

1. **Service Layer Pattern**: All business logic is isolated in the services layer, making it easy to replace with API calls later
2. **Custom CSS Utilities**: Built custom CSS utility classes to avoid PostCSS complexity
3. **React Context**: Used for global state management (Auth, Bookings, Rooms)
4. **Type-Safe**: Full TypeScript implementation with strict mode
5. **Modular Components**: Organized by feature (customer, staff, common)

## Features Implemented

## Key Features

### Customer Portal
- Search rooms by date range and category
- View room availability with pricing
- Real-time room status
- Multi-step booking flow
- Loyalty program benefits

### Staff Portal
- Real-time room status dashboard
- Occupancy rate tracking
- Booking management (confirm, check-in, check-out, cancel)
- Guest history and audit logs
- Loyalty member tracking

### Data Persistence Ready
All services are built to easily integrate with a REST API backend:
- Service layer is API-agnostic
- All business logic can be moved to backend
- UI components can consume API endpoints

## Next Steps

### Phase 2: Backend REST API (Future)
When creating the backend, implement these endpoints:

```
Rooms:
  GET /api/rooms
  GET /api/rooms/:id
  POST /api/rooms
  PUT /api/rooms/:id
  DELETE /api/rooms/:id
  GET /api/rooms/search

Bookings:
  GET /api/bookings
  GET /api/bookings/:id
  POST /api/bookings
  PUT /api/bookings/:id
  DELETE /api/bookings/:id
  POST /api/bookings/:id/check-in
  POST /api/bookings/:id/check-out

Customers:
  GET /api/customers
  GET /api/customers/:id
  POST /api/customers
  PUT /api/customers/:id

Loyalty:
  GET /api/loyalty/members/:customerId
  POST /api/loyalty/members
  PUT /api/loyalty/members/:id
  POST /api/loyalty/members/:id/add-points

Audit:
  GET /api/audit/logs
  GET /api/audit/logs/:entityType/:entityId
```

## Project Notes

- Sample data is initialized in services for demonstration
- All services use in-memory storage (data resets on page refresh)
- Ready for backend integration
- Responsive design works on mobile, tablet, and desktop
- Type-safe with full TypeScript support
- Modular and scalable architecture

## License

This project is for demonstration purposes.
