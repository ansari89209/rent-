# ⚡ Quick Start Guide - Rent-A-Drive

Get the application running in 5 minutes!

## 🚀 Fast Setup (For Local MongoDB)

### Step 1: Install Dependencies

Open **TWO** terminal windows.

**Terminal 1 - Backend:**
```bash
cd rent-a-drive/backend
npm install
```

**Terminal 2 - Frontend:**
```bash
cd rent-a-drive/frontend
npm install
```

---

### Step 2: Configure Environment

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rent-a-drive
JWT_SECRET=my-super-secret-key-for-college-project
NODE_ENV=development
```

**Frontend (.env):**
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition first, then:
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in backend `.env`

---

### Step 4: Seed Database

```bash
cd backend
npm run seed
```

Expected output:
```
✅ Cleared existing data
✅ Created admin user
✅ Created vendor user and profile
✅ Created regular user
✅ Created 4 sample vehicles
✅ Created sample booking
🎉 Database seeded successfully!
```

---

### Step 5: Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Wait for:
```
✅ Server running on port 5000
✅ MongoDB Connected
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for:
```
  VITE ready in XXX ms
  ➜  Local:   http://localhost:3000/
```

---

### Step 6: Access Application

Open browser: **http://localhost:3000**

---

## 🎯 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@example.com | Admin@123 |
| **Vendor** | vendor@example.com | Vendor@123 |
| **User** | user@example.com | User@123 |

---

## 📸 Add Vehicle Images (Optional)

Place your car images in: `frontend/src/assets/cars/`

Required filenames:
- `hector.png`
- `ameo.png`
- `citroen.png`
- `polo.png`

**Note:** Placeholder images will be used if not found.

---

## ✅ Verify Installation

### Test Backend
```bash
curl http://localhost:5000/health
```

Expected: `{"success":true,"message":"Server is running"}`

### Test Frontend
Open http://localhost:3000 - should see homepage with vehicles

---

## 🎬 Quick Demo Flow

### 1. As User:
1. Login with `user@example.com` / `User@123`
2. Browse vehicles on homepage
3. Click "View Details" on any vehicle
4. Select dates and book
5. Mock payment processes automatically
6. View booking in User Dashboard

### 2. As Vendor:
1. Login with `vendor@example.com` / `Vendor@123`
2. Go to Vendor Dashboard
3. Click "Add New Vehicle"
4. Fill form and submit
5. View vehicle in list
6. Check "Bookings" tab for incoming bookings

### 3. As Admin:
1. Login with `admin@example.com` / `Admin@123`
2. View statistics
3. Check "Vendors" tab
4. Check "All Bookings" tab

---

## 🐛 Troubleshooting

### Backend won't start

**MongoDB connection failed:**
```bash
# Check if MongoDB is running
# macOS/Linux
ps aux | grep mongod

# Windows
tasklist | findstr mongod
```

**Port 5000 in use:**
```bash
# Kill process
lsof -ti:5000 | xargs kill -9  # macOS/Linux
```

---

### Frontend won't start

**Port 3000 in use:**
```bash
# Kill process
lsof -ti:3000 | xargs kill -9  # macOS/Linux
```

**Dependencies error:**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

### Cannot login

**Check:**
1. Backend is running
2. MongoDB is running
3. Database is seeded
4. Check browser console for errors
5. Clear localStorage and try again

---

### Images not loading

**Solution:**
- Images fall back to placeholder automatically
- Check browser console for path errors
- Verify files in `frontend/src/assets/cars/`

---

## 📚 Next Steps

After setup:

1. **Read Full Documentation:**
   - Main README: `/README.md`
   - Backend README: `/backend/README.md`
   - Frontend README: `/frontend/README.md`

2. **Run Tests:**
   - Follow TESTING_GUIDE.md
   - Verify all features work

3. **Review Code:**
   - Explore backend controllers
   - Study frontend components
   - Understand data flow

---

## 🎓 For College Submission

Before submitting:

- [ ] Both servers run without errors
- [ ] All demo accounts work
- [ ] At least 4 vehicles visible
- [ ] Booking flow works end-to-end
- [ ] Screenshots taken (optional)
- [ ] Project zipped with all files
- [ ] README files included

---

## 💡 Tips

1. **Keep Both Terminals Open:** You need backend AND frontend running

2. **Check Console Logs:** Look for errors in:
   - Backend terminal
   - Frontend terminal
   - Browser console (F12)

3. **Use Demo Accounts:** Don't waste time registering new users for testing

4. **MongoDB Atlas:** Use if local MongoDB gives issues

5. **Port Conflicts:** Change ports in config files if needed

---

## 🆘 Still Having Issues?

Check these files:
- `TESTING_GUIDE.md` - Comprehensive testing steps
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- `backend/README.md` - Backend documentation
- `frontend/README.md` - Frontend documentation

---

**Setup Time:** ~5 minutes  
**First Run:** http://localhost:3000  
**Demo Ready:** ✅ Use provided accounts

---

## 🎉 Success Checklist

You're ready when you see:

- ✅ Backend console: "Server running on port 5000"
- ✅ Frontend opens at http://localhost:3000
- ✅ Homepage shows 4 vehicles
- ✅ Can login with demo accounts
- ✅ Can view vehicle details
- ✅ Can create booking

---

**Happy Coding! 🚀**
