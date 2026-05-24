# GSMFlow Backend

Core backend services for GSMFlow.

## Tech Stack
- Node.js (TypeScript)
- Express
- PostgreSQL
- JWT Authentication
- HMAC Request Signing
- Helmet & CORS for security

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL

### Installation
1. Clone the repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in the details.
4. Run the database schema in `database/schema.sql`.

### Development
Run `npm run dev` to start the development server with auto-reload.

### Security Features
- **JWT Authentication:** All protected routes require a Bearer token.
- **HMAC Request Signing:** Sensitive routes (credits, gateway) require an HMAC signature in the `x-gsmflow-hmac` header and a timestamp in `x-gsmflow-timestamp`.
- **TLS 1.3:** Mandatory for all client-server communication. In production, this should be handled by a reverse proxy or load balancer.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Payments
- `GET /api/credits/packages` - List available credit/subscription packages
- `POST /api/payments/create-checkout-session` - Create Stripe checkout session
- `POST /api/payments/webhook` - Stripe webhook handler

### Admin
- `GET /api/admin/users` - List all users
- `POST /api/admin/users/balance` - Update user balance
- `GET /api/admin/logs` - View all device operation logs
- `GET /api/admin/stats` - Dashboard statistics
- `POST /api/admin/packages` - Create credit/subscription package
- `PUT /api/admin/packages/:id` - Update package

### Updates
- `GET /api/updates/latest` - Get latest app version info
- `POST /api/updates/releases` - Add new app release (Admin only)
