// Frontend Integration Guide - Add this to your HTML file

const API_URL = 'http://localhost:8000/api';

// ============= Authentication Functions =============

async function register(email, password, firstName, lastName) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, firstName, lastName })
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      console.log('Registration successful!');
      return data;
    } else {
      console.error('Registration failed:', data.error);
      return null;
    }
  } catch (error) {
    console.error('Registration error:', error);
    return null;
  }
}

async function login(email, password) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      console.log('Login successful!');
      return data;
    } else {
      console.error('Login failed:', data.error);
      return null;
    }
  } catch (error) {
    console.error('Login error:', error);
    return null;
  }
}

function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  console.log('Logged out');
}

function getToken() {
  return localStorage.getItem('authToken');
}

function isLoggedIn() {
  return !!getToken();
}

// ============= User Functions =============

async function getUserProfile() {
  try {
    const token = getToken();
    if (!token) {
      console.error('No token found');
      return null;
    }

    const response = await fetch(`${API_URL}/users/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get profile error:', error);
    return null;
  }
}

async function updateUserProfile(firstName, lastName, phone, country, tradingExperience) {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ firstName, lastName, phone, country, tradingExperience })
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Update profile error:', error);
    return null;
  }
}

async function getUserStats() {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/users/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get stats error:', error);
    return null;
  }
}

// ============= Signal Functions =============

async function getSignals(pair = null, status = null, limit = 50, offset = 0) {
  try {
    let url = `${API_URL}/signals?limit=${limit}&offset=${offset}`;
    if (pair) url += `&pair=${pair}`;
    if (status) url += `&status=${status}`;

    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get signals error:', error);
    return null;
  }
}

async function getSignalById(id) {
  try {
    const response = await fetch(`${API_URL}/signals/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get signal error:', error);
    return null;
  }
}

// ============= Subscription Functions =============

async function getSubscriptions() {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/subscriptions`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get subscriptions error:', error);
    return null;
  }
}

async function createSubscription(plan, pairsCount = 1, paymentMethod = 'card') {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/subscriptions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ plan, pairsCount, paymentMethod })
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Create subscription error:', error);
    return null;
  }
}

async function cancelSubscription(subscriptionId) {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/subscriptions/${subscriptionId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Cancel subscription error:', error);
    return null;
  }
}

// ============= Account Functions =============

async function getAccounts() {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/accounts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get accounts error:', error);
    return null;
  }
}

async function createAccount(accountName, accountNumber, broker, balance = 0, currency = 'USD') {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ accountName, accountNumber, broker, balance, currency })
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Create account error:', error);
    return null;
  }
}

async function updateAccount(accountId, accountName, balance, status) {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/accounts/${accountId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ accountName, balance, status })
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Update account error:', error);
    return null;
  }
}

// ============= Example Usage =============

/*
// Register
await register('user@example.com', 'password123', 'John', 'Doe');

// Login
await login('user@example.com', 'password123');

// Get Profile
const profile = await getUserProfile();
console.log(profile);

// Update Profile
await updateUserProfile('John', 'Updated', '+1234567890', 'USA', '5+ years');

// Get Stats
const stats = await getUserStats();
console.log(stats);

// Get All Signals
const signals = await getSignals();
console.log(signals);

// Get Specific Signal
const signal = await getSignalById('signal-id');
console.log(signal);

// Create Subscription
const subscription = await createSubscription('premium', 10, 'card');
console.log(subscription);

// Get Subscriptions
const subs = await getSubscriptions();
console.log(subs);

// Create Account
const account = await createAccount('My MT4', '123456789', 'MetaTrader4', 10000, 'USD');
console.log(account);

// Get Accounts
const accounts = await getAccounts();
console.log(accounts);

// Update Account
await updateAccount('account-id', 'Updated Account', 12000, 'active');

// Logout
logout();
*/
