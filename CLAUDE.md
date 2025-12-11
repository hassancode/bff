# Best Friend Forever (BFF)

> AI-powered platform to connect like-minded people through intelligent matching and community building

## Project Goals

- **Primary Goal**: Create meaningful connections between people who share similar interests, values, and thinking patterns
- **Enable Discovery**: AI matching, interest groups, events, and search
- **Foster Engagement**: Build communities and facilitate online/offline interactions
- **Solve Loneliness**: Help people find their "tribe" of like-minded individuals
- **Personalized Experience**: Use AI to deeply understand users and provide highly relevant matches

## Key Areas

### Core Features
- User profiling with interests, values, and personality assessment
- AI-powered compatibility matching (LLM-based)
- Direct messaging and real-time chat
- Interest-based groups and communities
- Event creation and discovery
- User search and browse

### Technology Stack
- **Frontend**: React/Next.js with TypeScript
- **Mobile**: React Native or Flutter
- **Backend**: Node.js/Express or Python/FastAPI
- **Database**: PostgreSQL + MongoDB
- **AI/LLM**: Claude API or OpenAI for matching intelligence
- **Vector DB**: Pinecone/Weaviate for semantic search
- **Real-time**: WebSockets (Socket.io)
- **Auth**: OAuth 2.0, JWT
- **Cloud**: AWS/GCP/Azure
- **Caching**: Redis

### Architecture
- Microservices architecture for scalability
- Event-driven architecture for real-time features
- AI-first approach to matching (not just keyword matching)
- Privacy by design (user consent, data minimization)
- Progressive Web App (PWA) before native apps

## Constraints & Limitations

### Technical
- LLM API costs scale with usage
- Real-time messaging requires robust infrastructure
- Vector database costs for semantic search
- Mobile app development requires additional resources

### Privacy & Compliance
- Must comply with GDPR, CCPA regulations
- User consent required for data processing
- Age restrictions (18+ or parental consent)
- Content moderation requirements

### Business
- Need to validate product-market fit before scaling
- Competition from established platforms (Bumble BFF, Meetup, Discord)
- Requires critical mass of users per geography/interest
- Cold start problem for new users

## Design & Style

### Key Design Principles
- Privacy by design
- AI-first matching approach
- Progressive Web App approach
- Accessibility (WCAG compliance)
- Mobile-first responsive design

### User Experience
- Simple, intuitive onboarding
- Clear explanation of AI matches (why people are compatible)
- Safe, welcoming community atmosphere
- Seamless cross-platform experience

## Revenue Model

- Premium subscriptions (unlimited matches, advanced filters, priority matching)
- Event sponsorships
- Promoted groups/events
- Advanced AI matching features for premium users

---

**Note**: See CLAUDEv2.md for full detailed specifications, implementation plan, user stories, and architecture details.
