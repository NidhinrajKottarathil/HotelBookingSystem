# Hotel Booking System - Backend API Specification

This document outlines the REST API endpoints needed for Phase 2 backend development. The service layer in the React frontend is designed to easily integrate with these endpoints.

## Base URL
```
https://api.hotelbooking.com/v1
```

## Authentication

All endpoints (except login) require:
```
Authorization: Bearer <jwt_token>
```

## Core Endpoints

### Authentication

#### POST /auth/login
Request:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user-001",
    "email": "user@example.com",
    "userType": "CUSTOMER",
    "name": "John Doe"
  }
}
```

#### POST /auth/register
Request:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phoneNumber": "+1-555-0001",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "country": "United States"
}
```

Response: Same as login

### Rooms

#### GET /rooms
Query parameters:
- `category`: SINGLE, DOUBLE, SUITE, DELUXE, STUDIO
- `hotelId`: Hotel ID

Response:
```json
{
  "rooms": [
    {
      "id": "room-001",
      "roomNumber": "101",
      "category": "SINGLE",
      "status": "AVAILABLE",
      "floor": 1,
      "capacity": 1,
      "pricePerNight": 80,
      "description": "...",
      "amenities": ["WiFi", "TV"],
      "hotelId": "hotel-001"
    }
  ]
}
```

#### GET /rooms/:roomId
Response: Single room object

#### POST /rooms (Admin only)
Request:
```json
{
  "roomNumber": "101",
  "category": "SINGLE",
  "floor": 1,
  "capacity": 1,
  "pricePerNight": 80,
  "description": "...",
  "amenities": ["WiFi"],
  "hotelId": "hotel-001"
}
```

#### PUT /rooms/:roomId (Admin only)
Request: Room object with updates

#### DELETE /rooms/:roomId (Admin only)
Response: `{ "success": true }`

#### PUT /rooms/:roomId/status (Admin only)
Request:
```json
{
  "status": "MAINTENANCE"
}
```

#### GET /rooms/search
Query parameters:
- `checkInDate`: ISO 8601 date
- `checkOutDate`: ISO 8601 date
- `category`: Room category
- `numberOfGuests`: Number

Response:
```json
{
  "availableRooms": [
    {
      "roomId": "room-001",
      "roomNumber": "101",
      "category": "SINGLE",
      "pricePerNight": 80,
      "available": true,
      "availableFrom": "2024-07-10",
      "availableUntil": "2024-07-15"
    }
  ]
}
```

### Bookings

#### GET /bookings
Query parameters:
- `status`: CONFIRMED, CHECKED_IN, etc.
- `customerId`: Filter by customer

Response:
```json
{
  "bookings": [
    {
      "id": "booking-001",
      "customerId": "customer-001",
      "roomId": "room-001",
      "checkInDate": "2024-07-10",
      "checkOutDate": "2024-07-12",
      "status": "CONFIRMED",
      "numberOfGuests": 1,
      "totalPrice": 160,
      "source": "WEBSITE",
      "loyaltyPointsEarned": 160
    }
  ]
}
```

#### GET /bookings/:bookingId
Response: Single booking object

#### POST /bookings
Request:
```json
{
  "customerId": "customer-001",
  "roomId": "room-001",
  "checkInDate": "2024-07-10",
  "checkOutDate": "2024-07-12",
  "numberOfGuests": 1,
  "source": "WEBSITE",
  "specialRequests": "High floor please"
}
```

Response:
```json
{
  "booking": { /* booking object */ },
  "totalPrice": 160,
  "loyaltyPointsEarned": 160
}
```

#### PUT /bookings/:bookingId
Request: Booking updates (only certain fields)

#### DELETE /bookings/:bookingId
Response: `{ "success": true }`

#### POST /bookings/:bookingId/confirm (Staff only)
Response:
```json
{
  "booking": { /* updated booking */ },
  "confirmedAt": "2024-07-05T10:00:00Z"
}
```

#### POST /bookings/:bookingId/check-in (Staff only)
Response:
```json
{
  "booking": { /* updated booking */ },
  "checkedInAt": "2024-07-10T14:00:00Z"
}
```

#### POST /bookings/:bookingId/check-out (Staff only)
Response:
```json
{
  "booking": { /* updated booking */ },
  "checkedOutAt": "2024-07-12T11:00:00Z"
}
```

#### POST /bookings/:bookingId/cancel
Request:
```json
{
  "reason": "Customer requested"
}
```

Response:
```json
{
  "booking": { /* updated booking */ },
  "refundAmount": 160,
  "cancelledAt": "2024-07-05T10:00:00Z"
}
```

### Customers

#### GET /customers (Admin only)
Response:
```json
{
  "customers": [
    {
      "id": "customer-001",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phoneNumber": "+1-555-0001",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001",
      "country": "United States"
    }
  ]
}
```

#### GET /customers/:customerId
Response: Single customer object

#### PUT /customers/:customerId
Request: Customer updates

#### GET /customers/:customerId/bookings
Response: Array of customer's bookings

#### GET /customers/:customerId/history
Response: Complete history of stays and actions

### Loyalty Program

#### GET /loyalty/members/:customerId
Response:
```json
{
  "member": {
    "id": "loyalty-001",
    "customerId": "customer-001",
    "membershipNumber": "LM-001-001",
    "tier": "GOLD",
    "totalPoints": 15500,
    "totalNightsStayed": 25,
    "totalSpent": 5000,
    "joinDate": "2022-01-15",
    "lastActivityDate": "2024-07-05"
  }
}
```

#### POST /loyalty/members
Request:
```json
{
  "customerId": "customer-001"
}
```

Response: New loyalty member object

#### POST /loyalty/members/:memberId/add-points (Admin only)
Request:
```json
{
  "points": 500,
  "reason": "Booking completed"
}
```

Response:
```json
{
  "member": { /* updated member */ },
  "pointsAdded": 500,
  "newTotal": 16000,
  "tierUpgrade": { "from": "GOLD", "to": "PLATINUM" }
}
```

#### POST /loyalty/members/:memberId/redeem-points
Request:
```json
{
  "points": 1000,
  "rewardType": "DISCOUNT"
}
```

Response:
```json
{
  "success": true,
  "discount": 100,
  "pointsRemaining": 14500
}
```

#### GET /loyalty/members/:memberId/tier-progress
Response:
```json
{
  "currentTier": "GOLD",
  "currentPoints": 15500,
  "nextTier": "PLATINUM",
  "pointsNeeded": 34500,
  "progressPercent": 31
}
```

#### GET /loyalty/statistics (Admin only)
Response:
```json
{
  "statistics": {
    "totalMembers": 150,
    "byTier": {
      "BRONZE": 50,
      "SILVER": 60,
      "GOLD": 30,
      "PLATINUM": 10
    },
    "totalPoints": 2500000,
    "totalNightsStayed": 5000,
    "totalSpent": 1500000
  }
}
```

### Audit Logs

#### GET /audit/logs (Staff only)
Query parameters:
- `entityType`: ROOM, BOOKING, CUSTOMER, LOYALTY_MEMBER
- `action`: CREATED, UPDATED, etc.
- `userId`: Filter by staff member
- `startDate`: ISO 8601
- `endDate`: ISO 8601

Response:
```json
{
  "logs": [
    {
      "id": "audit-001",
      "entityType": "BOOKING",
      "entityId": "booking-001",
      "action": "CHECKED_IN",
      "userId": "staff-001",
      "changes": {
        "status": "CHECKED_IN",
        "checkedInAt": "2024-07-10T14:00:00Z"
      },
      "timestamp": "2024-07-10T14:00:00Z",
      "ipAddress": "192.168.1.1"
    }
  ]
}
```

#### GET /audit/logs/:entityType/:entityId (Staff only)
Response: Audit logs for specific entity

#### GET /audit/report (Staff only)
Query parameters:
- `startDate`: ISO 8601
- `endDate`: ISO 8601

Response:
```json
{
  "report": {
    "startDate": "2024-01-01",
    "endDate": "2024-07-05",
    "totalActions": 5000,
    "actionCounts": {
      "CREATED": 1000,
      "UPDATED": 2000,
      "CHECKED_IN": 1000,
      "CHECKED_OUT": 1000
    },
    "entityCounts": {
      "BOOKING": 3000,
      "ROOM": 1500,
      "CUSTOMER": 300,
      "LOYALTY_MEMBER": 200
    }
  }
}
```

#### POST /audit/suspicious-activities (Staff only)
Response:
```json
{
  "suspiciousActivities": [
    {
      "userId": "staff-001",
      "activityCount": 25,
      "timeWindow": 60,
      "timestamp": "2024-07-05T10:00:00Z"
    }
  ]
}
```

### Hotels

#### GET /hotels (Admin only)
Response: Array of all hotels

#### POST /hotels (Admin only)
Request:
```json
{
  "name": "Grand Hotel",
  "city": "New York",
  "state": "NY",
  "country": "United States",
  "address": "123 Main St",
  "postalCode": "10001",
  "phoneNumber": "+1-555-0001",
  "email": "info@grandhotel.com"
}
```

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### Error Codes
- `INVALID_REQUEST`: Request validation failed
- `UNAUTHORIZED`: Missing or invalid token
- `FORBIDDEN`: User doesn't have permission
- `NOT_FOUND`: Resource not found
- `CONFLICT`: Resource already exists
- `INTERNAL_SERVER_ERROR`: Server error

## Rate Limiting

All endpoints are rate limited:
- 1000 requests per hour per user
- Returns `429 Too Many Requests` when exceeded

## Pagination

List endpoints support pagination:
- `?page=1&limit=20`
- Response includes `total`, `page`, `limit`

## Response Codes

- `200 OK`: Success
- `201 Created`: Resource created
- `204 No Content`: Success with no content
- `400 Bad Request`: Invalid request
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Permission denied
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

## Data Types

### DateTimes
ISO 8601 format: `2024-07-05T10:00:00Z`

### Prices
Decimal with 2 decimal places: `160.00`

### Statuses
As specified in enums (e.g., CONFIRMED, CHECKED_IN)

## Implementation Notes

1. All dates should be in ISO 8601 format
2. Prices should use database decimal type
3. Passwords should be hashed (bcrypt or similar)
4. JWT tokens should expire after 24 hours
5. Implement proper CORS headers
6. Use HTTPS for all production endpoints
7. Implement request logging and monitoring
8. Cache room availability for performance
9. Use database transactions for booking operations
10. Implement background jobs for notifications

## Database Requirements

See TypeScript types in `src/types/index.ts` for field requirements.

Key tables:
- users
- customers
- rooms
- bookings
- loyalty_members
- audit_logs
- hotels

## Testing

All endpoints should be tested for:
- Valid requests
- Invalid requests
- Authorization failures
- Edge cases (double bookings, etc.)
- Performance under load

## Frontend Integration

The React service layer is designed to consume these endpoints:

```typescript
// Example: Replace RoomService with API calls
async searchAvailableRooms(criteria: SearchCriteria) {
  const params = new URLSearchParams({
    checkInDate: criteria.checkInDate.toISOString(),
    checkOutDate: criteria.checkOutDate.toISOString(),
    ...
  });
  
  const response = await fetch(`/api/v1/rooms/search?${params}`);
  return response.json();
}
```

## Security Considerations

1. Validate all inputs on server
2. Implement rate limiting
3. Use HTTPS only
4. Implement CORS properly
5. Never expose sensitive data in logs
6. Audit all staff actions
7. Implement row-level security for data access
8. Encrypt sensitive data in database
9. Implement API versioning
10. Use OAuth2 for third-party integrations
