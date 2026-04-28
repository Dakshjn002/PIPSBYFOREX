# Backend Setup - Quick Start Guide

## What You Have

✅ **Complete Node.js + Express Backend** with Supabase integration
✅ **Database schema** ready to use
✅ **All API endpoints** for authentication, users, signals, subscriptions, accounts
✅ **Frontend integration file** with ready-to-use JavaScript functions

---

## Step 1: Setup Supabase (2 minutes)

1. Go to [supabase.com](https://supabase.com) → Sign Up
2. Create new project → Copy your **Project URL** and **Anon Key**
3. Go to SQL Editor → Run the SQL tables (see backend/README.md)
4. Copy your **Service Role Key** from Project Settings

---

## Step 2: Configure Backend (2 minutes)

```bash
cd backend

# Copy environment template
cp .env.example .env

# Edit .env and add your Supabase credentials:
# SUPABASE_URL=your_url_here
# SUPABASE_ANON_KEY=your_key_here
# SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

---

## Step 3: Install & Run Backend (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

✓ Server runs on: **http://localhost:5000**

---

## Step 4: Connect Frontend (5 minutes)

### Option A: Add to Existing HTML

Add this to your `pips-by-forexx-v2.html` before closing `</head>`:

```html
<!-- API Integration -->
<script src="frontend-integration.js"></script>
```

Now you can use functions like:
```javascript
// Register user
await register('user@example.com', 'password123', 'John', 'Doe');

// Login
await login('user@example.com', 'password123');

// Get signals
const signals = await getSignals();

// Create subscription
await createSubscription('premium', 10);
```

### Option B: Create Login Form (Example)

```html
<form id="loginForm">
  <input type="email" id="email" placeholder="Email" required>
  <input type="password" id="password" placeholder="Password" required>
  <button type="submit">Login</button>
</form>

<script src="frontend-integration.js"></script>
<script>
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const result = await login(email, password);
    if (result) {
      alert('Login successful!');
      // Redirect to dashboard
      window.location.href = '/dashboard.html';
    } else {
      alert('Login failed!');
    }
  });
</script>
```

---

## API Endpoints Overview

### Auth
```
POST   /api/auth/register       - Register user
POST   /api/auth/login          - Login user
GET    /api/auth/me             - Get current user (needs token)
POST   /api/auth/logout         - Logout
```

### Users
```
GET    /api/users/profile       - Get profile
PUT    /api/users/profile       - Update profile
GET    /api/users/stats         - Get statistics
```

### Signals
```
GET    /api/signals             - All signals
GET    /api/signals/:id         - Single signal
POST   /api/signals             - Create signal (admin only)
PUT    /api/signals/:id         - Update signal (admin only)
```

### Subscriptions
```
GET    /api/subscriptions       - User subscriptions
POST   /api/subscriptions       - Create subscription
DELETE /api/subscriptions/:id   - Cancel subscription
```

### Accounts
```
GET    /api/accounts            - User accounts
POST   /api/accounts            - Create account
PUT    /api/accounts/:id        - Update account
```

---

## Common Integration Examples

### 1. Login & Display User Info
```javascript
async function handleLogin(email, password) {
  const result = await login(email, password);
  if (result) {
    const profile = await getUserProfile();
    document.getElementById('userName').textContent = profile.first_name;
  }
}
```

### 2. Display Trading Signals
```javascript
async function loadSignals() {
  const signals = await getSignals();
  const html = signals.map(signal => `
    <div class="signal-card">
      <h3>${signal.pair}</h3>
      <p>Direction: <strong>${signal.direction}</strong></p>
      <p>Entry: ${signal.entry}</p>
      <p>Target: ${signal.target}</p>
      <p>Stop Loss: ${signal.stop_loss}</p>
    </div>
  `).join('');
  document.getElementById('signals').innerHTML = html;
}
```

### 3. Subscribe to a Plan
```javascript
async function handleSubscription(plan) {
  const result = await createSubscription(plan, 10);
  if (result) {
    alert(`Subscribed to ${plan} plan!`);
  }
}
```

### 4. Show User Statistics
```javascript
async function loadStats() {
  const stats = await getUserStats();
  document.getElementById('accountCount').textContent = stats.accountsCount;
  document.getElementById('subscriptions').textContent = stats.activeSubscriptions;
}
```

---

## Environment Setup on Mac

```bash
# Install Node.js (if not installed)
brew install node

# Check installation
node --version
npm --version

# Go to backend directory
cd ~/Desktop/pipsbyforexxwebsite/backend

# Install packages
npm install

# Start server
npm run dev
```

---

## Database Tables Created

1. **users** - User accounts with authentication
2. **accounts** - Trading accounts (MT4, MetaTrader, etc.)
3. **signals** - Trading signals with entry/target/SL
4. **subscriptions** - User subscription plans

---

## Next Steps

1. ✅ Setup Supabase project
2. ✅ Configure .env file
3. ✅ Run `npm run dev` in backend folder
4. ✅ Add `frontend-integration.js` to HTML
5. ⏭️ Create login/register pages
6. ⏭️ Add payment integration (Stripe/Razorpay)
7. ⏭️ Add real-time signal updates (WebSocket)
8. ⏭️ Create admin dashboard

---

## Common Issues

### Server won't start
- Check if port 5000 is in use: `lsof -i :5000`
- Make sure .env file has Supabase URL and keys

### API returns 401 Unauthorized
- Token is missing or expired
- Check if `localStorage.authToken` is set after login

### CORS errors
- Update CORS_ORIGIN in .env to include your frontend URL
- Make sure backend is running on http://localhost:5000

### Database errors in Supabase
- Make sure SQL tables are created
- Check table names match exactly (use snake_case)

---

## File Structure

```
pipsbyforexxwebsite/
├── pips-by-forexx-v2.html          (Your frontend)
├── frontend-integration.js          (API functions - import this)
└── backend/
    ├── package.json
    ├── .env
    ├── .env.example
    ├── README.md
    └── src/
        ├── server.js
        ├── config/supabase.js
        ├── controllers/
        ├── routes/
        └── middleware/
```

---

## Support

Refer to:
- [Supabase Docs](https://supabase.com/docs)
- [Express.js Docs](https://expressjs.com)
- `backend/README.md` for full API documentation

**Your backend is ready to use! 🚀**
