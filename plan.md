Phase 1: Project Architecture
- Generate complete software architecture
- Monorepo structure
- Frontend/backend separation
- Microservice-ready structure
- Scalable folder organization
- Security architecture
- Database architecture
- Authentication flow
- WebSocket architecture
- Deployment architecture
- Include folder tree, architecture diagrams (ASCII allowed), and explanation of every major module.

Phase 2: Tech Stack
- MANDATORY STACK:
  - FRONTEND: Next.js, TypeScript, Tailwind CSS, ShadCN UI, Framer Motion, React Query / TanTanStack Query, Zustand or Redux Toolkit, Axios
  - BACKEND: NestJS or Express.js with TypeScript
  - DATABASE: PostgreSQL with Prisma ORM
  - AUTHENTICATION & SECURITY: JWT Access Tokens, Refresh Tokens, RBAC, Password hashing, Email verification, 2FA ready architecture, Helmet, Rate limiting, Audit logs, Session/device tracking
  - REAL-TIME: Socket.IO or Native WebSockets
  - STORAGE: Cloudinary or AWS S3 abstraction
  - DEVOPS: Docker, Docker Compose, CI/CD structure, Environment variables management

Phase 3: Database Design
- Generate complete PostgreSQL schema and Prisma models
- Relationships, constraints, indexing strategy
- Required tables/models:
  - AUTH: users, roles, permissions, sessions, refresh_tokens, audit_logs
  - EMPLOYEES: employees, departments, positions, attendance, leave_requests, payrolls
  - BLOGGING: posts, categories, tags, comments, reactions
  - MESSAGING: conversations, participants, messages, attachments, message_status
  - NOTIFICATIONS: notifications, notification_preferences
- Include timestamps, soft delete support, indexing, UUID primary keys.

Phase 4: Backend Implementation
- Generate complete backend code including:
  - AUTH MODULE: Register, Login, Logout, Refresh token, Password reset, Email verification
  - USER MODULE: CRUD, Profile management, Role assignment
  - EMPLOYEE MODULE: Employee onboarding, Attendance, Leave system, Payroll overview
  - BLOG MODULE: Create/edit/delete posts, Comments, Tags/categories, Rich text support
  - MESSAGING MODULE: Real-time messaging, Read receipts, Typing indicators, Group chats, File uploads
  - NOTIFICATION MODULE: In-app notifications, Real-time alerts

Phase 5: Frontend Implementation
- Generate:
  - Beautiful modern UI
  - Responsive enterprise dashboard
  - Mobile responsive layouts
  - Reusable component system
- Required pages:
  - AUTH: Login, Register, Forgot password, Verify email
  - DASHBOARD: Admin dashboard, HR dashboard, Employee dashboard
  - EMPLOYEE: Employee directory, Employee profile, Attendance pages, Leave requests
  - BLOG: Blog homepage, Post editor, Post details, Comments section
  - MESSAGING: Chat interface, Sidebar conversations, Typing indicators, File sharing UI
  - SETTINGS: Profile settings, Notification settings, Security settings
- Use: Clean SaaS-style UI, Modern animations, Elegant cards, Data tables, Charts/graphs.

Phase 6: Security Hardening
- Implement:
  - CSRF protection
  - XSS prevention
  - SQL injection prevention
  - API throttling
  - Request validation
  - Secure headers
  - File upload validation
  - Input sanitization
  - Secure cookie strategy
  - JWT rotation
- Generate:
  - Security best practices guide
  - Threat model overview

Phase 7: Real-Time System
- Implement:
  - Socket authentication
  - Online/offline presence
  - Typing indicators
  - Read receipts
  - Reconnection logic
  - Message queue handling
- Optimize for scalability.

Phase 8: Testing
- Generate:
  - Unit tests
  - Integration tests
  - API tests
  - Authentication tests
- Use: Jest, Supertest

Phase 9: DevOps & Deployment
- Generate:
  - Dockerfiles
  - Docker Compose
  - NGINX config
  - CI/CD workflow
  - Production deployment guide
- Include deployment for: VPS, AWS, Vercel, Railway, Render.

Phase 10: Performance Optimization
- Optimize:
  - Database queries
  - Pagination
  - Lazy loading
  - Caching
  - WebSocket optimization
  - Image optimization
  - API response times

Phase 11: Advanced Features
- Include:
  - Activity logs
  - Search engine
  - Global search
  - Admin analytics
  - Department analytics
  - Dark/light theme
  - Multi-language ready architecture
  - Announcement system
