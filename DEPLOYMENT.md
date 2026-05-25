# Deployment Guide

## Production Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to random 32+ char string
- [ ] Update admin credentials
- [ ] Set NODE_ENV=production
- [ ] Use strong MongoDB password
- [ ] Configure CORS for production domain
- [ ] Set up SSL/TLS certificate
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Test all features end-to-end
- [ ] Backup database strategy
- [ ] Update environment variables
- [ ] Review security settings

## Deployment Platforms

### 1. Docker Hub + VPS/Cloud Server

#### Build and Push Image

```bash
# Login to Docker Hub
docker login

# Build images
docker-compose build

# Tag images
docker tag vw-backend:latest yourusername/vw-backend:latest
docker tag vw-frontend:latest yourusername/vw-frontend:latest

# Push to Docker Hub
docker push yourusername/vw-backend:latest
docker push yourusername/vw-frontend:latest
```

#### Deploy on VPS

```bash
# SSH into VPS
ssh user@your-vps-ip

# Clone repository or create docker-compose.yml
git clone https://github.com/yourusername/vw-automotive.git
cd vw-automotive

# Create .env with production values
nano .env
nano backend/.env
nano frontend/.env

# Pull and run
docker-compose pull
docker-compose up -d

# Verify
docker-compose ps
```

### 2. AWS Deployment

#### Using ECS (Elastic Container Service)

```bash
# Create AWS account and configure CLI
aws configure

# Build and push to ECR
aws ecr create-repository --repository-name vw-backend --region us-east-1
aws ecr create-repository --repository-name vw-frontend --region us-east-1

# Tag and push
docker tag vw-backend:latest <account_id>.dkr.ecr.us-east-1.amazonaws.com/vw-backend:latest
docker push <account_id>.dkr.ecr.us-east-1.amazonaws.com/vw-backend:latest

# Create RDS MongoDB (or use MongoDB Atlas)
# Create Application Load Balancer
# Create ECS Cluster and Services
# Configure Auto Scaling
```

#### Environment Variables in AWS

Set in ECS Task Definition:
```
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=<random_string>
```

### 3. DigitalOcean App Platform

#### Setup via Web Console

1. Connect GitHub repository
2. Create new app
3. Configure build command:
   ```bash
   npm install && npm run build
   ```
4. Configure start command:
   ```bash
   npm start
   ```
5. Add MongoDB (DigitalOcean Managed Database or Atlas)
6. Set environment variables
7. Deploy

#### Or via doctl CLI

```bash
# Install doctl
brew install doctl

# Create app
doctl apps create --spec app.yaml

# View apps
doctl apps list

# Logs
doctl apps logs <app_id>
```

### 4. Heroku Deployment

#### Prepare for Heroku

```bash
# Create Heroku app
heroku create vw-automotive

# Add buildpacks
heroku buildpacks:add heroku/nodejs
heroku buildpacks:add heroku/ruby

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=<random_string>
heroku config:set CORS_ORIGIN=https://your-app.herokuapp.com

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Scale dynos
heroku ps:scale web=1
```

### 5. Kubernetes Deployment

#### Create Deployment Files

**backend-deployment.yaml:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: vw-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: vw-backend
  template:
    metadata:
      labels:
        app: vw-backend
    spec:
      containers:
      - name: backend
        image: yourusername/vw-backend:latest
        ports:
        - containerPort: 5000
        env:
        - name: NODE_ENV
          value: production
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: uri
```

#### Deploy to Kubernetes

```bash
# Create namespace
kubectl create namespace vw-automotive

# Create secrets
kubectl create secret generic db-secret \
  --from-literal=uri=mongodb://... \
  -n vw-automotive

# Deploy
kubectl apply -f k8s/ -n vw-automotive

# Check deployment
kubectl get pods -n vw-automotive
kubectl get svc -n vw-automotive

# View logs
kubectl logs <pod-name> -n vw-automotive
```

### 6. Railway.app Deployment

```bash
# Login to Railway
railway login

# Initialize project
railway init

# Add services in railway.toml
[services]
backend = "backend/"
frontend = "frontend/"
mongodb = "mongo"

# Deploy
railway up

# View logs
railway logs
```

### 7. Self-Hosted (Nginx + Systemd)

#### Setup on Linux Server

```bash
# SSH to server
ssh user@server.com

# Install dependencies
sudo apt update
sudo apt install -y docker.io docker-compose nginx

# Clone repository
git clone https://github.com/yourusername/vw-automotive.git
cd vw-automotive

# Create production env files
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit with production values
nano backend/.env

# Start services
sudo docker-compose up -d

# Setup Nginx reverse proxy
sudo nano /etc/nginx/sites-available/vw-automotive

# Enable site
sudo ln -s /etc/nginx/sites-available/vw-automotive /etc/nginx/sites-enabled/

# Test Nginx config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Setup SSL with Certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

#### Nginx Configuration for Self-Hosted

```nginx
upstream backend {
    server localhost:5000;
}

upstream frontend {
    server localhost:5173;
}

server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api/ {
        proxy_pass http://backend/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

## Production Environment Variables

```bash
# Backend
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/vw_automotive
JWT_SECRET=<generate-random-32-char-string>
JWT_EXPIRE=7d
CORS_ORIGIN=https://your-domain.com
MAX_FILE_SIZE=10485760
UPLOAD_DIR=/data/uploads

# Frontend
VITE_API_URL=https://your-domain.com/api
VITE_APP_NAME=VW Automotive
```

## Generate Random JWT Secret

```bash
# Linux/Mac
openssl rand -hex 32

# Or using node
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or online generator
# https://generatescotch.com/
```

## Database Migration

### MongoDB Atlas Setup

1. Create MongoDB Atlas account
2. Create cluster
3. Create database user
4. Whitelist IP address
5. Get connection string
6. Update MONGODB_URI in .env

```
mongodb+srv://username:password@cluster.mongodb.net/vw_automotive?retryWrites=true&w=majority
```

### Backup Strategy

```bash
# Backup from MongoDB Atlas
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/" --out backup/

# Backup automation (cron job)
0 2 * * * /usr/local/bin/backup-mongo.sh >> /var/log/backups.log 2>&1

# Restore from backup
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/" backup/
```

## Monitoring & Logging

### PM2 Process Manager

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start backend/dist/server.js --name "vw-backend"

# Monitor
pm2 monit

# Logs
pm2 logs

# Startup script
pm2 startup
pm2 save
```

### Logging Services

- **Sentry**: Error tracking
- **Loggly**: Log aggregation
- **DataDog**: Monitoring
- **New Relic**: APM

### Health Checks

```bash
# Add to your server/uptime monitor
curl -f http://your-domain.com/health || exit 1
```

## Performance Optimization

### Frontend
- Enable gzip compression ✓
- Use CDN for static assets
- Implement service workers
- Code splitting
- Image optimization

### Backend
- Enable response caching
- Database indexing ✓
- Connection pooling
- Rate limiting ✓
- Response compression ✓

### Database
- Indexed queries ✓
- Aggregation pipelines
- Connection pooling
- Query optimization

## Scaling Strategy

### Horizontal Scaling
```bash
# Run multiple backend instances
backend-1:5000
backend-2:5000
backend-3:5000

# Use load balancer (Nginx, HAProxy, AWS ALB)
# Route traffic across instances
```

### Vertical Scaling
- Increase server CPU/RAM
- Upgrade database tier
- Increase connection limits

### Caching
- Redis for sessions
- CDN for static content
- Database query caching

## Security Hardening

```bash
# Update all dependencies
npm audit fix

# Use secrets manager (AWS Secrets, HashiCorp Vault)
# Enable HTTPS/TLS
# Setup WAF (Web Application Firewall)
# Enable DDoS protection
# Regular security audits
# SQL injection prevention (use prepared statements)
# XSS protection
# CSRF tokens
# Rate limiting ✓
# API authentication ✓
```

## Disaster Recovery

- **RTO**: Recovery Time Objective - 1 hour
- **RPO**: Recovery Point Objective - 15 minutes
- Automated backups
- Multi-region replication
- Failover testing
- Incident response plan

## Post-Deployment

1. ✅ Monitor error rates
2. ✅ Check performance metrics
3. ✅ Verify all features work
4. ✅ Monitor user feedback
5. ✅ Test with real users
6. ✅ Setup alerts
7. ✅ Document runbooks

---

**Ready for production! 🚀**
