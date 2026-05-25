# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format
All responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": {}
}
```

## Endpoints

### AUTH ENDPOINTS

#### Register
**POST** `/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
Response:
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login
**POST** `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
Response: (Same as register)

#### Get Profile
**GET** `/auth/profile`
- Requires: Authentication
Response:
```json
{
  "success": true,
  "user": { ... }
}
```

---

### VEHICLE ENDPOINTS

#### List Vehicles
**GET** `/vehicles?type=SUV&fuel=Petrol&minPrice=20000&maxPrice=50000&page=1&limit=12&sortBy=price_low`

Query Parameters:
- `type`: SUV | Sedan | Hatchback | Electric | Performance
- `fuel`: Petrol | Diesel | Electric | Hybrid
- `minPrice`: number
- `maxPrice`: number
- `search`: search string
- `page`: page number (default: 1)
- `limit`: results per page (default: 12)
- `sortBy`: price_low | price_high | newest

Response:
```json
{
  "success": true,
  "vehicles": [ ... ],
  "pagination": {
    "current": 1,
    "total": 5,
    "total": 50
  }
}
```

#### Get Vehicle Details
**GET** `/vehicles/:id`

Response:
```json
{
  "success": true,
  "vehicle": { ... },
  "related": [ ... ]
}
```

#### Search Vehicles
**GET** `/vehicles/search?q=tiguan`

#### Create Vehicle (Admin)
**POST** `/vehicles`
- Requires: Authentication + Admin role
```json
{
  "name": "Tiguan",
  "model": "Tiguan 2024",
  "year": 2024,
  "type": "SUV",
  "price": 35000,
  "engine": "2.0L TSI",
  "fuel": "Petrol",
  "transmission": "Automatic",
  "horsepower": 184,
  "torque": 236,
  "acceleration": 8.5,
  "topSpeed": 193,
  "fuelEfficiency": 25.5,
  "seating": 5,
  "description": "Premium mid-size SUV...",
  "features": ["Sunroof", "AWD"],
  "images": ["url1", "url2"]
}
```

#### Update Vehicle (Admin)
**PUT** `/vehicles/:id`
- Requires: Authentication + Admin role
- Same payload as create

#### Delete Vehicle (Admin)
**DELETE** `/vehicles/:id`
- Requires: Authentication + Admin role

---

### BOOKING ENDPOINTS

#### Create Booking
**POST** `/bookings`
- Requires: Authentication
```json
{
  "vehicleId": "vehicle_id",
  "bookingDate": "2024-12-25",
  "preferredTime": "10:00",
  "notes": "Optional notes",
  "userDetails": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  }
}
```

#### Get My Bookings
**GET** `/bookings/my-bookings`
- Requires: Authentication

#### Get Booking Details
**GET** `/bookings/:id`
- Requires: Authentication

#### Update Booking Status (Admin)
**PUT** `/bookings/:id/status`
- Requires: Authentication + Admin role
```json
{
  "status": "confirmed|pending|completed|cancelled"
}
```

#### Get All Bookings (Admin)
**GET** `/bookings?page=1&limit=20`
- Requires: Authentication + Admin role

#### Get Booking Stats (Admin)
**GET** `/bookings/stats/overview`
- Requires: Authentication + Admin role

---

### WISHLIST ENDPOINTS

#### Add to Wishlist
**POST** `/wishlist`
- Requires: Authentication
```json
{
  "vehicleId": "vehicle_id"
}
```

#### Get Wishlist
**GET** `/wishlist`
- Requires: Authentication

#### Check Wishlist
**GET** `/wishlist/:vehicleId/check`
- Requires: Authentication
Response:
```json
{
  "success": true,
  "isInWishlist": true/false
}
```

#### Remove from Wishlist
**DELETE** `/wishlist/:vehicleId`
- Requires: Authentication

---

### USER ENDPOINTS

#### Get Profile
**GET** `/users/profile`
- Requires: Authentication

#### Update Profile
**PUT** `/users/profile`
- Requires: Authentication
```json
{
  "name": "John Doe",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001"
}
```

#### Change Password
**POST** `/users/change-password`
- Requires: Authentication
```json
{
  "currentPassword": "old_password",
  "newPassword": "new_password"
}
```

#### Upload Profile Image
**POST** `/users/upload-profile-image`
- Requires: Authentication
- Content-Type: multipart/form-data
- Field: profileImage (file)

---

### ADMIN ENDPOINTS

#### Dashboard Stats
**GET** `/admin/dashboard`
- Requires: Authentication + Admin role

Response:
```json
{
  "success": true,
  "totalUsers": 42,
  "totalVehicles": 8,
  "totalBookings": 15,
  "recentBookings": [ ... ],
  "bookingsByStatus": {
    "pending": 5,
    "confirmed": 8,
    "completed": 2,
    "cancelled": 0
  }
}
```

#### Activity Logs
**GET** `/admin/activity-logs?page=1&limit=50`
- Requires: Authentication + Admin role

#### Get All Users
**GET** `/admin/users?page=1&limit=20`
- Requires: Authentication + Admin role

#### Delete User
**DELETE** `/admin/users/:id`
- Requires: Authentication + Admin role

#### Vehicle Stats
**GET** `/admin/vehicles/stats`
- Requires: Authentication + Admin role

---

### UPLOAD ENDPOINTS

#### Upload Single Image
**POST** `/upload/image`
- Requires: Authentication
- Content-Type: multipart/form-data
- Field: image (file)

Response:
```json
{
  "success": true,
  "url": "/uploads/filename.jpg",
  "filename": "filename.jpg"
}
```

#### Upload Multiple Images
**POST** `/upload/images`
- Requires: Authentication
- Content-Type: multipart/form-data
- Field: images (multiple files)

Response:
```json
{
  "success": true,
  "urls": [
    { "url": "/uploads/file1.jpg", "filename": "file1.jpg" },
    { "url": "/uploads/file2.jpg", "filename": "file2.jpg" }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Vehicle not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Auth required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## Rate Limiting

- **Limit**: 100 requests per 15 minutes
- **Window**: 15 minutes (900 seconds)
- **Header**: `X-RateLimit-*`

---

## CORS

Allowed origins:
- `http://localhost:5173` (development)
- `http://localhost` (production)

Configure via `CORS_ORIGIN` environment variable.

---

## Authentication Flow

1. User registers or logs in
2. Server returns JWT token
3. Client stores token in localStorage
4. Client includes token in Authorization header for subsequent requests
5. Server validates token on each request
6. If token expires, client receives 401
7. Client should redirect to login page

---

## Pagination

Query parameters:
- `page`: 1-indexed page number (default: 1)
- `limit`: Results per page (default: 12-20)

Response:
```json
{
  "pagination": {
    "current": 1,
    "total": 5,
    "count": 50
  }
}
```

---

## Filtering Examples

### Filter by Vehicle Type and Price Range
```
GET /api/vehicles?type=SUV&minPrice=20000&maxPrice=50000
```

### Search Vehicles
```
GET /api/vehicles?search=tiguan
```

### Sort by Price (Ascending)
```
GET /api/vehicles?sortBy=price_low
```

### Combine Multiple Filters
```
GET /api/vehicles?type=Electric&fuel=Electric&minPrice=30000&page=1&limit=12&sortBy=newest
```

---

Last Updated: 2024
