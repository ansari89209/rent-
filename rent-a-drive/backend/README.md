# Rent-A-Drive Backend API

Backend API for the Car Rental Platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- JWT-based authentication and authorization
- Role-based access control (USER, VENDOR, ADMIN)
- RESTful API endpoints
- MongoDB database with Mongoose ODM
- File upload support (local storage)
- Mock payment system
- Email notifications (console logging)
- Input validation and error handling

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rent-a-drive
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### MongoDB Setup Options

**Option 1: Local MongoDB**
- Install MongoDB Community Edition
- Start MongoDB service:
  ```bash
  # macOS
  brew services start mongodb-community
  
  # Linux
  sudo systemctl start mongod
  
  # Windows
  net start MongoDB
  ```

**Option 2: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string and update `MONGODB_URI` in `.env`
- Example: `mongodb+srv://username:password@cluster.mongodb.net/rent-a-drive`

## 🌱 Seed Database

Run the seed script to populate the database with sample data:

```bash
npm run seed
```

This creates:
- Admin user: `admin@example.com` / `Admin@123`
- Vendor user: `vendor@example.com` / `Vendor@123`
- Regular user: `user@example.com` / `User@123`
- 4 sample vehicles
- 1 sample booking

## 🏃 Running the Server

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user profile (Protected)
- `PUT /api/users/me` - Update current user profile (Protected)

### Vendors
- `POST /api/vendors/apply` - Apply as vendor (Protected: USER)
- `GET /api/vendors` - Get all vendors (Protected: ADMIN)
- `PUT /api/vendors/:id/approve` - Approve vendor (Protected: ADMIN)
- `GET /api/vendors/me` - Get vendor profile (Protected: VENDOR)

### Vehicles
- `GET /api/vehicles` - Get all vehicles (Public)
  - Query params: `search`, `type`, `minPrice`, `maxPrice`, `location`
- `GET /api/vehicles/:id` - Get vehicle by ID (Public)
- `POST /api/vehicles` - Create vehicle (Protected: VENDOR)
- `PUT /api/vehicles/:id` - Update vehicle (Protected: VENDOR)
- `DELETE /api/vehicles/:id` - Delete vehicle (Protected: VENDOR)
- `GET /api/vehicles/vendor/my` - Get vendor's vehicles (Protected: VENDOR)

### Bookings
- `POST /api/bookings` - Create booking (Protected: USER)
- `GET /api/bookings/user` - Get user bookings (Protected: USER)
- `GET /api/bookings/vendor` - Get vendor bookings (Protected: VENDOR)
- `GET /api/bookings/admin` - Get all bookings (Protected: ADMIN)
- `PUT /api/bookings/:id/confirm` - Confirm booking (Protected: VENDOR/ADMIN)
- `PUT /api/bookings/:id/cancel` - Cancel booking (Protected: USER/VENDOR/ADMIN)

### Payments
- `POST /api/payments/mock` - Process mock payment (Protected)
- `GET /api/payments/:bookingId` - Get payment status (Protected)

### Uploads
- `POST /api/uploads` - Upload image file (Protected: VENDOR)

## 🔐 Authentication

All protected routes require JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📝 Example API Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "USER"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Vehicles with Filters
```bash
curl "http://localhost:5000/api/vehicles?type=SUV&minPrice=1000&maxPrice=2000"
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "vehicleId": "vehicle_id_here",
    "startDate": "2024-12-01",
    "endDate": "2024-12-05"
  }'
```

### Process Mock Payment
```bash
curl -X POST http://localhost:5000/api/payments/mock \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "bookingId": "booking_id_here"
  }'
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── controllers/     # Route controllers
│   ├── middlewares/     # Custom middlewares
│   ├── utils/           # Utility functions
│   ├── index.js         # App entry point
│   └── seed.js          # Database seeding
├── uploads/             # Uploaded files storage
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## 🧪 Testing

Use the health check endpoint to verify the server is running:

```bash
curl http://localhost:5000/health
```

## 🔧 Troubleshooting

### Port already in use
```bash
# Kill process on port 5000
# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB connection failed
- Check if MongoDB service is running
- Verify MONGODB_URI in `.env`
- Check network connectivity for Atlas

### JWT errors
- Ensure JWT_SECRET is set in `.env`
- Check token format: `Bearer <token>`
- Verify token hasn't expired (30 days default)

## 📄 License

MIT

## 👥 Support

For issues or questions, please refer to the project documentation or contact the development team.
