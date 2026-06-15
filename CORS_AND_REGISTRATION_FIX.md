# CORS Error & Registration Issue - Complete Fix

## Issues Found & Fixed ✅

I found and fixed **3 issues** preventing registration:

---

## Issue 1: Port 5000 Occupied by macOS Control Center

**Problem:**
```bash
lsof -i :5000
# COMMAND   PID   USER
# ControlCe 595 anjali   (macOS Control Center)
```

Express server couldn't start on port 5000, so:
- Frontend couldn't reach backend
- CORS preflight failed
- Browser blocked the request

**Fix: Changed server port to 3001**

**Files Updated:**
1. `server/.env` - Changed `PORT=5000` → `PORT=3001`
2. `client/.env` - Changed API URL to `http://localhost:3001/api/v1`

---

## Issue 2: Response Chaining in authController.js

**Problem:**
```javascript
// ❌ Split response calls
res.status(201).cookie(...).cookie(...);
res.json(...);  // Separate call
```

Express sends headers/cookies when first method ends, then can't send them again.

**Fix: Proper method chaining**

```javascript
// ✅ Single chain
res
  .status(201)
  .cookie(...)
  .cookie(...)
  .json(...);
```

**Files Updated:**
- `server/src/controllers/authController.js` - Both register and login functions

---

## Issue 3: Mongoose Pre-Hook with Async/Await ⚠️ **Critical**

**Problem:**
```javascript
// ❌ Old Mongoose syntax
userSchema.pre('save', async function (next) {
  ...
  next();  // ❌ Error: next is not a function
});
```

Mongoose 9.x changed how pre-hooks work with async/await. Calling `next()` in an async function causes "next is not a function" error.

**Fix: Return from async function instead**

```javascript
// ✅ New syntax for Mongoose 9.x
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;  // Return early if not modified
  }
  // Hash password (no next() call needed)
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});
```

**Files Updated:**
- `server/src/models/User.js` - Password hashing pre-hook

**Why it works:**
- Mongoose detects when pre-hook returns a Promise
- If Promise resolves, Mongoose continues to next hook
- No explicit `next()` callback needed

---

## Complete CORS Explanation

### What Is CORS?
Browser security feature that prevents malicious sites from accessing your API.

### Why You Got the Error
```
CORS policy: No 'Access-Control-Allow-Origin' header
```

**Your setup:**
- Frontend: http://localhost:**5173**
- Backend: http://localhost:**5000** (or wasn't running at all)

Different ports = different origins = browser blocks request

### How It's Fixed
1. ✅ Backend running on port 3001
2. ✅ Frontend configured to use port 3001 API URL
3. ✅ CORS headers sent in response:
   ```
   Access-Control-Allow-Origin: http://localhost:5173
   Access-Control-Allow-Credentials: true
   ```

---

## Testing the Fix

### Test 1: Server Health
```bash
curl http://localhost:3001/health
# Should return 200 OK with uptime
```

### Test 2: Registration via API
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@example.com",
    "password":"Password123",
    "confirmPassword":"Password123"
  }'

# Should return 201 Created with user data and token
```

**Response:**
```json
{
  "statusCode": 201,
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    },
    "token": "eyJhbGc..."
  }
}
```

### Test 3: Registration via Browser
1. Go to http://localhost:5173/register
2. Fill in form
3. Click Sign Up
4. **Should redirect to Dashboard** ✅

---

## Port Configuration

### Why Port 3001?

```bash
# Port 5000 - Occupied
lsof -i :5000
# ControlCe (macOS system service)

# Port 3001 - Free
lsof -i :3001
# (Empty - available)
```

### How to Change It Back (if needed)

If you want to use port 5000 again:

1. **Kill macOS service using 5000:**
   ```bash
   launchctl list | grep -i airtunes
   launchctl unload ~/Library/LaunchAgents/com.apple.AirTunes.plist
   ```

2. **Update .env files:**
   ```bash
   # server/.env
   PORT=5000
   
   # client/.env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

3. **Restart servers:**
   ```bash
   npm run dev
   ```

---

## Mongoose Pre-Hook Reference

### Old Pattern (❌ Doesn't work)
```javascript
userSchema.pre('save', async function (next) {
  try {
    await someAsyncOperation();
    next();  // ❌ Error: next is not a function
  } catch (err) {
    next(err);  // ❌ Error: next is not a function
  }
});
```

### New Pattern (✅ Works in Mongoose 9.x)
```javascript
userSchema.pre('save', async function () {
  // Just write your code
  await someAsyncOperation();
  // Return implicitly or explicitly
  return;
});
```

### If You Need Error Handling
```javascript
userSchema.pre('save', async function () {
  try {
    await someAsyncOperation();
  } catch (err) {
    throw err;  // Throw instead of calling next(err)
  }
});
```

---

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| CORS error | Server on wrong port | Use port 3001, update .env files |
| "next is not a function" | Mongoose pre-hook syntax | Remove `next` parameter, use return/throw |
| 201 but no cookies | Response chaining broken | Use single `.status().cookie().json()` chain |
| Server won't start | Port occupied | Change to different port (3001) |
| MongoDB connection error | MongoDB not running | `brew services start mongodb-community` |
| Redis connection error | Redis not running | `brew services start redis` |

---

## Files Changed

### Backend
1. ✅ `server/.env` - PORT changed to 3001
2. ✅ `server/src/models/User.js` - Fixed pre-hook
3. ✅ `server/src/controllers/authController.js` - Fixed response chaining (register & login)

### Frontend
1. ✅ `client/.env` - API URL changed to localhost:3001

---

## Verification Checklist

```bash
✅ Port 3001 is free: lsof -i :3001
✅ Server responds to health check: curl http://localhost:3001/health
✅ MongoDB is running: mongo --version (or check Compass)
✅ Redis is running: redis-cli ping (returns PONG)
✅ Frontend env correct: cat client/.env
✅ Backend env correct: cat server/.env
✅ Registration works: curl POST to /auth/register
✅ Browser shows Dashboard: http://localhost:5173/register → submit → /dashboard
```

---

## Next Steps

### 1. Start the Servers
```bash
# Kill any old processes
pkill -f node || true
pkill -f npm || true

# Start fresh
npm run dev
```

### 2. Test Registration
- Go to http://localhost:5173/register
- Fill in:
  - First Name: John
  - Last Name: Doe
  - Email: john@example.com
  - Password: Password123
  - Confirm: Password123
- Click Sign Up
- Should see Dashboard

### 3. Verify Cookies
- Press F12 → Application → Cookies
- Should see:
  - `accessToken` (15 min expiry)
  - `refreshToken` (7 day expiry)

---

## Reference

- [CORS Explained](./CORS_EXPLAINED.md)
- [Mongoose Pre Hooks](https://mongoosejs.com/docs/middleware.html)
- [Express CORS Middleware](https://expressjs.com/en/resources/middleware/cors.html)

---

**Status: ✅ FIXED - Registration working on port 3001**
