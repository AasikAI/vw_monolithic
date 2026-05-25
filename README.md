# VW Automotive - Premium Vehicle Showcase Platform

A modern, production-ready full-stack web application for automotive vehicle showcase, test drive booking, and fleet management. Built with React, Node.js, MongoDB, and Docker.

## 🎯 Features

### User Features
- **Vehicle Catalog**: Browse, search, and filter vehicles by type, fuel, price
- **Vehicle Details**: Comprehensive specs, images, features, and ratings
- **Test Drive Booking**: Easy booking system with date/time selection
- **Wishlist**: Save favorite vehicles for later
- **User Dashboard**: Manage profile and bookings
- **Authentication**: Secure JWT-based login/registration
- **Responsive Design**: Works on desktop, tablet, and mobile

### Admin Features
- **Admin Dashboard**: Real-time analytics and statistics
- **Vehicle Management**: Add, edit, delete vehicles
- **Booking Management**: View and manage all test drive bookings
- **User Management**: Manage registered users
- **Activity Logs**: Track all admin actions

## 📋 Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Framer Motion for animations
- Zustand for state management
- Axios for API calls
- React Router for navigation
- React Hot Toast for notifications

### Backend
- Node.js with Express.js
- TypeScript
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads
- Express Validator for validation
- Morgan for logging
- Helmet for security
- CORS support

### Infrastructure
- Docker & Docker Compose
- Nginx reverse proxy
- MongoDB with persistent volumes
- Multi-stage Docker builds

## 📁 Project Structure

```
vw-automotive/
├── frontend/                 # React Vite application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── store/           # Zustand state stores
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── Dockerfile
│   └── .env.example
├── backend/                  # Express API server
│   ├── src/
│   │   ├── config/          # Database config
│   │   ├── controllers/     # Request handlers
│   │   ├── middlewares/     # Express middlewares
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── scripts/         # Seed scripts
│   │   └── server.ts        # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
├── nginx/                    # Nginx reverse proxy config
│   ├── nginx.conf
│   └── conf.d/
│       └── default.conf
├── docker-compose.yml        # Docker Compose configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose (recommended)
- Node.js 18+ (for local development)
- npm or yarn

### Option 1: Using Docker Compose (Recommended)

1. **Clone or extract the project**
```bash
cd vw-automotive
```

2. **Create environment files**
```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. **Build and start services**
```bash
docker-compose up --build
```

4. **Seed database (optional, in another terminal)**
```bash
docker exec vw-backend npm run seed
```

5. **Access the application**
- Frontend: http://localhost
- Backend API: http://localhost/api
- MongoDB: localhost:27017

### Option 2: Local Development

#### Backend Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Create .env file**
```bash
cp .env.example .env
```

3. **Start MongoDB locally**
```bash
# Using Docker
docker run -d -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=admin123 mongo:6-alpine
```

4. **Seed database**
```bash
npm run seed
```

5. **Start development server**
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

#### Frontend Setup

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Create .env file**
```bash
cp .env.example .env
```

3. **Start development server**
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🔐 Authentication

### Demo Credentials

**Admin User:**
- Email: `admin@vwautomotive.com`
- Password: `Admin@12345`

**Regular User:**
- Email: `john@example.com`
- Password: `Password@123`

### JWT Authentication

- JWT tokens stored in localStorage
- Auto-refresh on 401 responses
- Protected routes require authentication
- Admin routes require admin role

## 📚 API Documentation

### Authentication Endpoints

```
POST   /api/auth/register          # User registration
POST   /api/auth/login             # User login
GET    /api/auth/profile           # Get current user profile
```

### Vehicle Endpoints

```
GET    /api/vehicles               # List all vehicles (with filters)
GET    /api/vehicles/:id           # Get vehicle details
GET    /api/vehicles/search?q=...  # Search vehicles
POST   /api/vehicles               # Create vehicle (admin only)
PUT    /api/vehicles/:id           # Update vehicle (admin only)
DELETE /api/vehicles/:id           # Delete vehicle (admin only)
```

### Booking Endpoints

```
POST   /api/bookings               # Create test drive booking
GET    /api/bookings/my-bookings   # Get user's bookings
GET    /api/bookings/:id           # Get booking details
PUT    /api/bookings/:id/status    # Update booking status (admin)
GET    /api/bookings               # Get all bookings (admin)
```

### Wishlist Endpoints

```
POST   /api/wishlist               # Add to wishlist
GET    /api/wishlist               # Get user's wishlist
DELETE /api/wishlist/:vehicleId    # Remove from wishlist
GET    /api/wishlist/:vehicleId/check  # Check if in wishlist
```

### User Endpoints

```
GET    /api/users/profile          # Get user profile
PUT    /api/users/profile          # Update user profile
POST   /api/users/change-password  # Change password
POST   /api/users/upload-profile-image  # Upload profile image
```

### Admin Endpoints

```
GET    /api/admin/dashboard        # Dashboard statistics
GET    /api/admin/activity-logs    # Admin activity logs
GET    /api/admin/users            # Get all users
DELETE /api/admin/users/:id        # Delete user
GET    /api/admin/vehicles/stats   # Vehicle statistics
```

## 🗄️ Database Schemas

### User
```typescript
{
  name: string
  email: string (unique)
  password: string (hashed)
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  profileImage?: string
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}
```

### Vehicle
```typescript
{
  name: string
  model: string
  year: number
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Electric' | 'Performance'
  price: number
  engine: string
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid'
  transmission: 'Manual' | 'Automatic'
  horsepower: number
  torque: number
  acceleration: number
  topSpeed: number
  fuelEfficiency: number
  seating: number
  description: string
  features: string[]
  images: string[]
  rating: number
  reviews: number
  inStock: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Booking
```typescript
{
  userId: ObjectId (ref: User)
  vehicleId: ObjectId (ref: Vehicle)
  bookingDate: Date
  preferredTime: string
  notes?: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  userDetails: {
    name: string
    email: string
    phone: string
  }
  createdAt: Date
  updatedAt: Date
}
```

## 🛠️ Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=VW Automotive
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://admin:admin123@localhost:27017/vw_automotive?authSource=admin
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
MAX_FILE_SIZE=10485760
UPLOAD_DIR=uploads
ADMIN_EMAIL=admin@vwautomotive.com
```

## 🐳 Docker Commands

### Build and Start
```bash
docker-compose up --build
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Execute Commands in Container
```bash
docker exec vw-backend npm run seed
docker exec vw-backend npm run build
```

### Remove Everything
```bash
docker-compose down -v
```

## 🔍 Troubleshooting

### MongoDB Connection Fails
- Ensure MongoDB is running and accessible
- Check credentials in .env file
- Verify network connection in docker-compose.yml

### Frontend Can't Connect to Backend
- Check CORS_ORIGIN in backend .env
- Verify API_URL in frontend .env
- Check nginx configuration

### Port Already in Use
- Change ports in docker-compose.yml
- Or stop conflicting services: `lsof -i :PORT`

### Build Fails
- Clear node_modules: `rm -rf node_modules`
- Clear npm cache: `npm cache clean --force`
- Rebuild: `docker-compose up --build`

## 📦 Building for Production

### Frontend Build
```bash
cd frontend
npm run build
# Output in dist/
```

### Backend Build
```bash
cd backend
npm run build
# Output in dist/
```

### Docker Production Build
```bash
docker-compose -f docker-compose.yml build
docker-compose up -d
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcryptjs for password encryption
- **Helmet**: Security headers middleware
- **CORS**: Configured origin validation
- **Rate Limiting**: 100 requests per 15 minutes
- **Input Validation**: express-validator for all inputs
- **MongoDB Injection Protection**: Mongoose schemas
- **File Upload**: Type validation and size limits

## 📝 Seeding Database

The seed script creates:
- 1 admin user
- 2 regular users
- 8 sample vehicles with complete specifications

```bash
# Run seed script
npm run seed
```

## 🚀 Deployment

### AWS Deployment
1. Push to AWS ECR
2. Deploy via ECS or Kubernetes
3. Configure RDS for MongoDB Atlas or managed MongoDB
4. Set up Application Load Balancer

### Heroku Deployment
1. Create app: `heroku create app-name`
2. Add MongoDB Atlas addon
3. Set environment variables
4. Deploy: `git push heroku main`

### DigitalOcean App Platform
1. Connect GitHub repository
2. Configure build and run commands
3. Add MongoDB instance
4. Deploy

## 📈 Performance Optimization

- **Frontend**: Vite for fast builds, tree-shaking, code splitting
- **Backend**: Express middleware optimization, connection pooling
- **Database**: Indexed queries, proper relationships
- **Docker**: Multi-stage builds, minimal image sizes
- **Nginx**: Gzip compression, caching headers

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

Educational purpose only. Not for commercial use without modification.

## 🎓 Learning Resources

This project demonstrates:
- Full-stack JavaScript development
- React hooks and state management
- Express.js REST APIs
- MongoDB schema design
- Docker containerization
- JWT authentication
- Responsive UI design
- Error handling and validation

## 📞 Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check console for error messages
4. Verify environment variables

## ✨ Features Coming Soon

- Vehicle comparison engine
- Advanced search filters
- Email notifications
- Payment integration
- Real-time chat support
- Mobile app
- Analytics dashboard

---

**Built with ❤️ - VW Automotive Platform v1.0.0**
