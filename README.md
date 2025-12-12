# BFF (Best Friend Forever)

> AI-powered platform to connect like-minded people through intelligent matching and community building

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

BFF is a cross-platform application designed to help people find and connect with like-minded individuals based on shared interests, values, and decision-making patterns. Using advanced LLM-powered matching algorithms, the platform analyzes user profiles, preferences, and behavioral patterns to suggest meaningful connections.

The platform addresses the growing challenge of finding genuine connections in an increasingly digital world, where traditional social networks often fail to facilitate deep, meaningful relationships based on true compatibility.

## ✨ Features

### Core Features

- **🔐 User Authentication**: Secure registration and login with JWT tokens
- **👤 User Profiling**: Comprehensive profiles with interests, values, and personality traits
- **🤖 AI-Powered Matching**: LLM-based compatibility analysis using Claude API
- **💬 Real-time Messaging**: WebSocket-based chat system
- **👥 Interest Groups**: Create and join communities around shared interests
- **📅 Events**: Organize and discover virtual and in-person meetups
- **🔍 User Search**: Advanced filtering by interests, location, and preferences
- **📊 Match Explanations**: AI-generated explanations for why users are compatible

### Upcoming Features

- Video/voice calling
- Gamification (badges, achievements)
- Calendar integration
- Advanced privacy controls
- Multi-language support
- Verification system
- Premium subscriptions

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API Client**: Axios
- **Real-time**: Socket.IO Client

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Language**: TypeScript
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator, Zod

### Databases
- **Relational**: PostgreSQL 16 (connections, notifications)
- **Document**: MongoDB 7 (user profiles, messages, groups, events)
- **Cache**: Redis 7 (sessions, performance)

### AI/ML
- **LLM**: Anthropic Claude API (Claude 3.5 Sonnet)
- **Use Cases**: Compatibility scoring, match explanations

### DevOps
- **Containerization**: Docker & Docker Compose
- **Process Manager**: PM2 (production)
- **Logging**: Winston

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (for containerized setup)
- Anthropic API Key (for AI matching features)

### Installation

#### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bff.git
   cd bff
   ```

2. **Set up environment variables**
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   # Edit backend/.env and add your ANTHROPIC_API_KEY

   # Frontend
   cp frontend/.env.local.example frontend/.env.local
   ```

3. **Start all services with Docker Compose**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - PostgreSQL on port 5432
   - MongoDB on port 27017
   - Redis on port 6379
   - Backend API on port 3001
   - Frontend app on port 3000

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Health check: http://localhost:3001/health

#### Option 2: Local Development

1. **Install dependencies**
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   cd ..
   ```

2. **Set up databases**

   Start PostgreSQL, MongoDB, and Redis locally or use Docker for databases only:
   ```bash
   docker-compose up -d postgres mongodb redis
   ```

3. **Initialize PostgreSQL schema**
   ```bash
   psql -U bff_user -d bff_db -f backend/src/config/schema.sql
   ```

4. **Start development servers**
   ```bash
   # From root directory
   npm run dev

   # Or start individually:
   npm run dev:backend  # Backend on port 3001
   npm run dev:frontend # Frontend on port 3000
   ```

## 📁 Project Structure

```
bff/
├── backend/                 # Backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── socket/         # WebSocket handlers
│   │   ├── utils/          # Utility functions
│   │   └── index.ts        # Entry point
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # Frontend application
│   ├── src/
│   │   ├── app/           # Next.js pages
│   │   ├── components/    # React components
│   │   ├── lib/           # Utilities & API client
│   │   ├── store/         # State management
│   │   └── types/         # TypeScript types
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── docs/                   # Documentation
├── docker-compose.yml      # Docker services
├── package.json           # Root package.json
├── CLAUDE.md              # Project overview
├── CLAUDEv2.md            # Detailed specifications
└── README.md              # This file
```

## 📚 API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123",
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1990-01-01"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### User Endpoints

#### Update Profile
```http
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "bio": "Love hiking and photography",
  "interests": ["Hiking", "Photography", "Travel"],
  "values": ["Adventure", "Creativity", "Honesty"],
  "location": {
    "city": "San Francisco",
    "state": "CA",
    "country": "USA"
  }
}
```

#### Search Users
```http
GET /api/users/search?query=hiking&interests=Photography,Travel
Authorization: Bearer <token>
```

### Matching Endpoints

#### Get Matches
```http
GET /api/matches?limit=10
Authorization: Bearer <token>
```

#### Create Connection
```http
POST /api/matches/connection
Authorization: Bearer <token>
Content-Type: application/json

{
  "targetUserId": "user-id",
  "compatibilityScore": 85,
  "explanation": "You both love hiking..."
}
```

#### Respond to Connection
```http
PUT /api/matches/connection/:connectionId
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "accepted"  // or "declined"
}
```

### Group Endpoints

#### Get Groups
```http
GET /api/groups
Authorization: Bearer <token>
```

#### Create Group
```http
POST /api/groups
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Hiking Enthusiasts",
  "description": "For people who love hiking",
  "category": "Outdoor",
  "tags": ["hiking", "nature", "adventure"]
}
```

### Event Endpoints

#### Get Events
```http
GET /api/events
Authorization: Bearer <token>
```

#### Create Event
```http
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Weekend Hike",
  "description": "Join us for a morning hike",
  "eventType": "in-person",
  "startTime": "2024-04-01T09:00:00Z",
  "endTime": "2024-04-01T12:00:00Z",
  "location": {
    "address": "123 Trail St",
    "city": "San Francisco",
    "state": "CA",
    "country": "USA"
  },
  "tags": ["hiking", "outdoor"]
}
```

### WebSocket Events

#### Connect
```javascript
const socket = io('http://localhost:3001', {
  auth: { token: 'your-jwt-token' }
});
```

#### Send Message
```javascript
socket.emit('send_message', {
  conversationId: 'conv-id',
  receiverId: 'user-id',
  content: 'Hello!'
});
```

#### Receive Message
```javascript
socket.on('new_message', (message) => {
  console.log('New message:', message);
});
```

## 💻 Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Linting
```bash
# Backend
cd backend
npm run lint

# Frontend
cd frontend
npm run lint
```

### Type Checking
```bash
# Backend
cd backend
npm run typecheck

# Frontend
cd frontend
npm run typecheck
```

### Database Migrations

To reset and reinitialize the PostgreSQL database:
```bash
docker-compose exec postgres psql -U bff_user -d bff_db -f /docker-entrypoint-initdb.d/schema.sql
```

## 🚢 Deployment

### Production Build

1. **Build the applications**
   ```bash
   cd backend && npm run build
   cd ../frontend && npm run build
   ```

2. **Set production environment variables**
   - Update `.env` files with production values
   - Use strong secrets for JWT tokens
   - Configure production database URLs
   - Add your Anthropic API key

3. **Deploy to your platform**
   - Docker containers (recommended)
   - AWS (EC2, ECS, or Elastic Beanstalk)
   - Heroku
   - DigitalOcean
   - Vercel (frontend only)

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=production
PORT=3001
POSTGRES_HOST=your-postgres-host
POSTGRES_DB=your-db-name
POSTGRES_USER=your-db-user
POSTGRES_PASSWORD=your-secure-password
MONGODB_URI=mongodb://your-mongo-host:27017/bff
REDIS_HOST=your-redis-host
JWT_SECRET=your-very-secure-jwt-secret
REFRESH_TOKEN_SECRET=your-very-secure-refresh-secret
ANTHROPIC_API_KEY=your-anthropic-api-key
CORS_ORIGIN=https://your-frontend-domain.com
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com
NEXT_PUBLIC_WS_URL=wss://your-api-domain.com
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure code passes linting and type checking

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Bumble BFF, Meetup, and Hinge
- Built with Claude AI assistance
- Uses Anthropic's Claude API for intelligent matching

## 📞 Support

For questions and support:
- Open an issue on GitHub
- Email: support@bff-platform.com
- Documentation: See CLAUDE.md and CLAUDEv2.md

## 🗺️ Roadmap

See [CLAUDEv2.md](CLAUDEv2.md) for detailed implementation phases and future enhancements.

### Phase 1: MVP ✅
- [x] User authentication
- [x] Profile creation
- [x] AI matching
- [x] Real-time messaging
- [x] Groups and events
- [x] User search

### Phase 2: Enhancement (Coming Soon)
- [ ] Mobile apps (React Native)
- [ ] Video/voice calling
- [ ] Advanced AI features
- [ ] Gamification
- [ ] Premium subscriptions
- [ ] Multi-language support

---

Built with ❤️ by the BFF Team
