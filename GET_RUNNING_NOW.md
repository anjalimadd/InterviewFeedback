# Get Registration Working NOW ✅

## Issues Were:
1. ❌ Port 5000 occupied by macOS
2. ❌ Mongoose pre-hook using old syntax
3. ❌ Response chaining broken

## All Fixed! ✅

---

## Step 1: Kill Old Processes
```bash
pkill -f node || true
pkill -f npm || true
sleep 2
```

---

## Step 2: Make Sure Databases Run

### Check MongoDB
```bash
brew services list | grep mongodb
# Should show "mongodb-community started"

# If not started:
brew services start mongodb-community
```

### Check Redis
```bash
redis-cli ping
# Should return: PONG

# If not running:
brew services start redis
```

---

## Step 3: Start the App
```bash
cd /Users/anjali/Desktop/development/Realtime\ Interview\ Feedback\ Board
npm run dev
```

**Wait for:**
```
✓ server compiled successfully
✓ client compiled successfully
  ➜  Local:   http://localhost:5173/
```

---

## Step 4: Test Registration

### Via Browser (Best)
1. Open http://localhost:5173/register
2. Fill in:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: Password123
   - Confirm Password: Password123
3. Click **Sign Up**
4. **Should see Dashboard** ✅

### Via API (If Browser Doesn't Work)
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"testuser@example.com",
    "password":"Password123",
    "confirmPassword":"Password123"
  }'

# Should return 201 Created
```

---

## Check Cookies (F12)
Press `F12` → **Application** → **Cookies** → `http://localhost:5173`

You should see:
- ✅ `accessToken` (15 min)
- ✅ `refreshToken` (7 days)

---

## Troubleshooting

### "Server not running"
```bash
# Check if running
curl http://localhost:3001/health

# If not:
pkill -f node || true
npm run dev:server
```

### "MongoDB connection failed"
```bash
brew services start mongodb-community
```

### "Redis connection failed"
```bash
brew services start redis
```

### "Port 3001 in use"
```bash
lsof -i :3001
# Kill the process
kill -9 <PID>
```

### "CORS error in browser"
- ✅ Already fixed!
- Make sure frontend on 5173, backend on 3001
- Check `client/.env` has `VITE_API_URL=http://localhost:3001/api/v1`

---

## You're Done! 🎉

Once you see the **Dashboard** after registration, Phase 1 is complete:
- ✅ JWT tokens working
- ✅ Password hashing working
- ✅ Redis token storage working
- ✅ CORS configured correctly
- ✅ Registration form with validation
- ✅ Dashboard with user data

**Next: Phase 2 - Interview Questions CRUD with MongoDB optimization!**

---

## Port Information
- **Frontend:** http://localhost:**5173** (React)
- **Backend:** http://localhost:**3001** (Node/Express)
- **MongoDB:** localhost:27017
- **Redis:** localhost:6379

(Changed from 5000 because macOS Control Center was using it)
