# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (v20.10+) - [Install Docker](https://docs.docker.com/get-docker/)
- **Docker Compose** (v1.29+) - Usually comes with Docker Desktop
- **Git** - For version control
- **Node.js** (v18+) - For local development without Docker

Verify installations:
```bash
docker --version
docker-compose --version
git --version
node --version
```

## Project Setup

### Step 1: Clone or Extract Project

```bash
# Clone from repository
git clone https://github.com/yourusername/vw-automotive.git
cd vw-automotive

# Or if extracted as zip
cd vw-automotive
```

### Step 2: Create Environment Files

Copy environment templates:

```bash
# Root
cp .env.example .env

# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

### Step 3: Update Environment Variables (Optional)

Edit `.env` files if needed. Default values work for local development.

**backend/.env:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://admin:admin123@mongodb:27017/vw_automotive?authSource=admin
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost
```

**frontend/.env:**
```env
VITE_API_URL=http://localhost:5000/api
```

## Option A: Docker Setup (Recommended)

### Start Application

```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up --build -d
```

**First startup takes 2-3 minutes.** Services starting:
- MongoDB (database)
- Backend API (port 5000)
- Frontend (port 5173)
- Nginx (port 80)

### Verify Services

```bash
# Check running containers
docker-compose ps

# Check logs
docker-compose logs -f

# Check specific service
docker-compose logs -f backend
```

### Seed Database

In a new terminal:
```bash
docker exec vw-backend npm run seed
```

Output should show:
```
✓ Admin user created
✓ Created 2 regular users
✓ Created 8 vehicles
✓ Database seeding completed successfully!

Default Login Credentials:
Admin:
  Email: admin@vwautomotive.com
  Password: Admin@12345
```

### Access Application

- **Frontend**: http://localhost or http://localhost:5173
- **API**: http://localhost:5000/api or http://localhost/api
- **Health Check**: http://localhost:5000/health

### Stop Application

```bash
# Stop containers (keeps volumes)
docker-compose down

# Stop and remove everything
docker-compose down -v

# View stopped containers
docker-compose ps -a
```

## Option B: Local Development Setup

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Start MongoDB**
   
   Using Docker:
   ```bash
   docker run -d \
     --name vw-mongodb \
     -p 27017:27017 \
     -e MONGO_INITDB_ROOT_USERNAME=admin \
     -e MONGO_INITDB_ROOT_PASSWORD=admin123 \
     -e MONGO_INITDB_DATABASE=vw_automotive \
     mongo:6-alpine
   ```

   Or use MongoDB Atlas cloud database (update MONGODB_URI in .env)

3. **Seed Database**
   ```bash
   npm run seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

   Server runs on: http://localhost:5000

   Watch for output:
   ```
   ✓ Server running on http://localhost:5000
   ✓ API documentation available at http://localhost:5000/api
   ✓ MongoDB connected successfully
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

   Opens automatically at: http://localhost:5173

## First Login

1. **Open Application**
   - Visit http://localhost:5173

2. **Login with Demo Account**
   - Email: `john@example.com`
   - Password: `Password@123`

3. **Explore Features**
   - Browse vehicles
   - Add to wishlist
   - Book test drive
   - View profile

4. **Admin Dashboard** (Optional)
   - Email: `admin@vwautomotive.com`
   - Password: `Admin@12345`
   - Visit: http://localhost:5173/admin

## Useful Commands

### Docker Commands

```bash
# View all containers
docker ps -a

# View logs
docker logs <container_id>

# Execute command in container
docker exec <container_id> <command>

# Stop specific container
docker stop <container_id>

# Remove container
docker rm <container_id>

# View images
docker images

# Build image
docker build -t image_name .
```

### Docker Compose Commands

```bash
# Build services
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View logs
docker-compose logs -f

# Execute command
docker-compose exec service_name command

# View status
docker-compose ps

# Rebuild specific service
docker-compose up --build backend
```

### Backend Commands

```bash
cd backend

# Install dependencies
npm install

# Development server
npm run dev

# Build production
npm run build

# Start production
npm start

# Run linter
npm run lint

# Format code
npm run format

# Seed database
npm run seed
```

### Frontend Commands

```bash
cd frontend

# Install dependencies
npm install

# Development server
npm run dev

# Build production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
lsof -i :5000
lsof -i :5173
lsof -i :27017

# Kill process
kill -9 <PID>
```

Or change ports in docker-compose.yml

### MongoDB Connection Error

```bash
# Check if MongoDB is running
docker ps | grep mongodb

# Check MongoDB logs
docker logs vw-mongodb

# Verify connection string in .env
# Default: mongodb://admin:admin123@mongodb:27017/vw_automotive?authSource=admin
```

### Build Fails

```bash
# Clear cache
docker system prune -a

# Remove volumes
docker volume prune

# Rebuild
docker-compose up --build

# Or locally:
rm -rf node_modules package-lock.json
npm install
```

### Frontend Can't Connect to Backend

Check these:
1. Backend is running: `docker ps | grep backend`
2. CORS_ORIGIN is correct: Check backend/.env
3. VITE_API_URL is correct: Check frontend/.env
4. Network connectivity: Check docker network

```bash
# Check docker network
docker network ls
docker network inspect vw-network
```

### API Returns 401 Unauthorized

- Token expired: Re-login
- Invalid token: Clear localStorage and re-login
- Check JWT_SECRET in backend/.env

### Database Not Seeding

```bash
# Verify MongoDB is running
docker exec vw-mongodb mongosh --version

# Check database
docker exec vw-mongodb mongosh -u admin -p admin123 --authenticationDatabase admin --eval "db.users.countDocuments()"

# Reseed
docker exec vw-backend npm run seed
```

## Performance Tips

1. **Use Docker Compose** - Easier resource management
2. **Keep containers running** - Reduces startup overhead
3. **Use native Docker** - WSL2 on Windows for better performance
4. **Monitor resources** - `docker stats`

## Security Notes

Before Production:
1. Change JWT_SECRET to strong random string
2. Update admin credentials
3. Use HTTPS/SSL certificate
4. Set NODE_ENV=production
5. Use strong MongoDB password
6. Configure firewall rules
7. Enable CORS for specific domains

## Database Backup

```bash
# Backup MongoDB
docker exec vw-mongodb mongodump --uri="mongodb://admin:admin123@localhost:27017/" --authenticationDatabase admin --out /data/backup

# Restore MongoDB
docker exec vw-mongodb mongorestore --uri="mongodb://admin:admin123@localhost:27017/" /data/backup
```

## Next Steps

1. ✅ Setup complete
2. 📖 Read [README.md](./README.md) for full documentation
3. 📚 Check [API.md](./API.md) for API reference
4. 🧪 Explore features
5. 🎓 Study the code
6. 🚀 Deploy when ready

## Support

- 📖 Check README.md
- 📚 Check API.md
- 🐛 Review logs: `docker-compose logs`
- 💬 Check troubleshooting section

---

**Congratulations! Your VW Automotive platform is ready to go! 🚀**
