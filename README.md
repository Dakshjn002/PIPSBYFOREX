# Pips by Forexx - Backend API

A complete Node.js + Express backend for the Pips by Forexx trading platform with Supabase integration.

## Features

- **User Authentication** - Register, login, profile management with JWT
- **Trading Signals** - Create, view, and update trading signals
- **Subscription Management** - Handle user subscriptions and plans
- **Account Management** - Multiple trading accounts per user
- **User Statistics** - Track user activity and subscriptions

## Tech Stack

- **Runtime**: Node.js with ES Modules
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT + bcrypt
- **CORS**: Enabled for frontend integration

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── supabase.js         # Supabase client configuration
│   ├── controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── signalController.js
│   │   ├── subscriptionController.js
│   │   └── accountController.js
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware
│   ├── routes/                 # API endpoints
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── signals.js
│   │   ├── subscriptions.js
│   │   └── accounts.js
│   └── server.js               # Express app setup
├── package.json
├── .env.example                # Environment variables template
└── .gitignore

```

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy credentials:
   - Supabase URL
   - Anon Key
   - Service Role Key

### 3. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
PORT=5000
JWT_SECRET=your_random_secret_key
```

### 4. Create Database Tables in Supabase

Go to Supabase Dashboard → SQL Editor and run this SQL:

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  first_name VARCHAR,
  last_name VARCHAR,
  phone VARCHAR,
  country VARCHAR,
  trading_experience VARCHAR,
  role VARCHAR DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Trading Accounts Table
CREATE TABLE accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  account_name VARCHAR NOT NULL,
  account_number VARCHAR UNIQUE NOT NULL,
  broker VARCHAR NOT NULL,
  balance NUMERIC DEFAULT 0,
  currency VARCHAR DEFAULT 'USD',
  status VARCHAR DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Trading Signals Table
CREATE TABLE signals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pair VARCHAR NOT NULL,
  direction VARCHAR NOT NULL,
  entry NUMERIC NOT NULL,
  target NUMERIC NOT NULL,
  stop_loss NUMERIC NOT NULL,
  description TEXT,
  status VARCHAR DEFAULT 'pending',
  result VARCHAR,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Subscriptions Table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  plan VARCHAR NOT NULL,
  pairs_count INT DEFAULT 1,
  payment_method VARCHAR,
  status VARCHAR DEFAULT 'active',
  start_date TIMESTAMP DEFAULT NOW(),
  end_date TIMESTAMP,
  cancelled_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 5. Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)
- `POST /api/auth/logout` - Logout user (requires token)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/stats` - Get user statistics

### Signals
- `GET /api/signals` - Get all signals
- `GET /api/signals/:id` - Get single signal
- `POST /api/signals` - Create signal (admin only)
- `PUT /api/signals/:id` - Update signal (admin only)

### Subscriptions
- `GET /api/subscriptions` - Get user subscriptions
- `POST /api/subscriptions` - Create subscription
- `DELETE /api/subscriptions/:id` - Cancel subscription

### Accounts
- `GET /api/accounts` - Get user accounts
- `POST /api/accounts` - Create account
- `PUT /api/accounts/:id` - Update account

## Frontend Integration

Add this to your HTML frontend:

```javascript
const API_URL = 'http://localhost:5000/api';
let token = localStorage.getItem('authToken');

// Register
async function register(email, password, firstName, lastName) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, firstName, lastName })
  });
  const data = await res.json();
  localStorage.setItem('authToken', data.token);
  return data;
}

// Login
async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  localStorage.setItem('authToken', data.token);
  return data;
}

// Get User Profile
async function getUserProfile() {
  const res = await fetch(`${API_URL}/users/profile`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}
```

## Environment Variables

```
SUPABASE_URL              # Your Supabase project URL
SUPABASE_ANON_KEY         # Public JWT token for Supabase
SUPABASE_SERVICE_ROLE_KEY # Service role key for admin operations
PORT                      # Server port (default: 5000)
NODE_ENV                  # development or production
JWT_SECRET                # Secret key for JWT signing
JWT_EXPIRE                # Token expiration time (default: 7d)
CORS_ORIGIN               # Allowed origins for CORS
```

## Error Handling

All endpoints return JSON with error messages:

```json
{
  "error": "Error message here"
}
```

## Security Notes

- Passwords are hashed with bcrypt
- JWT tokens required for protected routes
- Admin role needed for signal management
- CORS enabled only for specified origins
- Environment variables kept in .env (not committed)

## Next Steps

1. **Connect Frontend** - Update HTML to use API endpoints
2. **Add Payment Integration** - Integrate Stripe/Razorpay
3. **Real-time Updates** - Add WebSocket for live signals
4. **Notifications** - Email/SMS notifications for signals
5. **Admin Dashboard** - Create admin panel for manual signal management

## Support

For issues or questions, check the API endpoints and Supabase documentation.
