# BFF Setup Guide

Complete setup guide for local development.

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker Desktop (for containerized setup)
- Git
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## Quick Start with Docker

This is the recommended approach for local development.

### 1. Clone and Setup

```bash
git clone https://github.com/yourusername/bff.git
cd bff
```

### 2. Environment Configuration

#### Backend Environment
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and add your API keys:
```env
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
```

#### Frontend Environment
```bash
cp frontend/.env.local.example frontend/.env.local
```

### 3. Start All Services

```bash
docker-compose up -d
```

This command will:
- Download and start PostgreSQL, MongoDB, and Redis
- Build and start the backend API
- Build and start the frontend app

### 4. Verify Services

Check if all services are running:
```bash
docker-compose ps
```

You should see all services as "Up".

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Health: http://localhost:3001/health

## Local Development (Without Docker)

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Start Databases

You have two options:

#### Option A: Use Docker for Databases Only
```bash
docker-compose up -d postgres mongodb redis
```

#### Option B: Install Locally
- Install PostgreSQL 16
- Install MongoDB 7
- Install Redis 7

### 3. Initialize PostgreSQL

```bash
# Connect to PostgreSQL
psql -U bff_user -d bff_db

# Run the schema
\i backend/src/config/schema.sql
\q
```

### 4. Configure Environment Variables

Same as Docker setup - copy `.env.example` files and add your API keys.

### 5. Start Development Servers

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd frontend
npm run dev
```

Or use the convenience script from root:
```bash
npm run dev
```

## Troubleshooting

### Port Already in Use

If ports are already in use, you can change them:

**Backend (.env):**
```env
PORT=3002  # Change from 3001
```

**Frontend (next.config.js):**
```javascript
// Add to next.config.js
module.exports = {
  // ...
  env: {
    PORT: '3001'  // Change from 3000
  }
}
```

**Docker Compose:**
Edit `docker-compose.yml` and change port mappings.

### Database Connection Issues

**PostgreSQL:**
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# View logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

**MongoDB:**
```bash
# Check MongoDB
docker-compose ps mongodb

# View logs
docker-compose logs mongodb
```

### Backend Not Starting

1. Check logs:
   ```bash
   docker-compose logs backend
   ```

2. Verify environment variables are set correctly
3. Ensure databases are running and healthy
4. Check if node_modules are installed

### Frontend Build Errors

1. Clear Next.js cache:
   ```bash
   cd frontend
   rm -rf .next
   npm run dev
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Testing the Setup

### 1. Register a New User

```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "dateOfBirth": "1990-01-01"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Get Matches (requires token from login)

```bash
curl -X GET http://localhost:3001/api/matches \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Development Workflow

1. Make code changes
2. Backend auto-reloads with `tsx watch`
3. Frontend auto-reloads with Next.js Fast Refresh
4. Test your changes
5. Commit and push

## Common Commands

```bash
# View all logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (clears all data)
docker-compose down -v

# Rebuild services
docker-compose build

# Restart a specific service
docker-compose restart backend
```

## Next Steps

1. Read the [API Documentation](./API.md)
2. Review the [Architecture Guide](./ARCHITECTURE.md)
3. Check out [CLAUDEv2.md](../CLAUDEv2.md) for detailed features
4. Start building!
