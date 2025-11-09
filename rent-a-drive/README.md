# 🚗 Rent-A-Drive - Car Rental Platform

A full-stack MERN (MongoDB, Express, React, Node.js) car rental platform with role-based access control for Users, Vendors, and Admins.

## 📋 Project Overview

Rent-A-Drive is a comprehensive car rental platform that allows:
- **Users** to browse and book vehicles
- **Vendors** to list and manage their vehicles
- **Admins** to oversee platform operations

## 🌟 Features

### User Features
- Browse available vehicles with advanced filtering
- View detailed vehicle information
- Book vehicles with date selection
- Mock payment processing
- Manage bookings (view, cancel)
- User dashboard

### Vendor Features
- Apply to become a vendor
- Add, edit, delete vehicles
- Manage vehicle listings
- View incoming bookings
- Confirm/manage bookings
- Vendor dashboard

### Admin Features
- Approve vendor applications
- View platform statistics
- Monitor all bookings
- Manage users and vehicles
- Admin dashboard

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Multer for file uploads
- Express Validator
- Nodemailer (console logging)

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form
- Zod validation
- Axios

## 📁 Project Structure

```
rent-a-drive/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── models/       # Mongoose models
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Route controllers
│   │   ├── middlewares/  # Auth & role middlewares
│   │   ├── utils/        # Validation & utilities
│   │   ├── index.js      # Server entry point
│   │   └── seed.js       # Database seeding
│   ├── uploads/          # Local file storage
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── assets/       # Images & static files
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── services/     # API services
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── package.json
    └── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository** (or extract the files)
```bash
cd rent-a-drive
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run seed    # Seed database with sample data
npm run dev     # Start backend server
```

Backend will run on `http://localhost:5000`

3. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
cp .env.example .env
# Verify VITE_API_URL points to backend
npm run dev     # Start frontend dev server
```

Frontend will run on `http://localhost:3000`

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## 🎯 Demo Accounts

After running the seed script, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | Admin@123 |
| Vendor | vendor@example.com | Vendor@123 |
| User | user@example.com | User@123 |

## 📸 Adding Vehicle Images

Place your car images in `/frontend/src/assets/cars/` with these names:
- `hector.png`
- `ameo.png`
- `citroen.png`
- `polo.png`

Place your logo in `/frontend/src/assets/logo.png`

**Note:** Placeholder images will be used if actual images are not found.

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
Protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

### Main Endpoints

**Auth**
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user

**Vehicles**
- `GET /vehicles` - Get all vehicles (with filters)
- `GET /vehicles/:id` - Get vehicle by ID
- `POST /vehicles` - Create vehicle (Vendor)
- `PUT /vehicles/:id` - Update vehicle (Vendor)
- `DELETE /vehicles/:id` - Delete vehicle (Vendor)

**Bookings**
- `POST /bookings` - Create booking (User)
- `GET /bookings/user` - Get user bookings (User)
- `GET /bookings/vendor` - Get vendor bookings (Vendor)
- `GET /bookings/admin` - Get all bookings (Admin)
- `PUT /bookings/:id/confirm` - Confirm booking
- `PUT /bookings/:id/cancel` - Cancel booking

**Payments**
- `POST /payments/mock` - Process mock payment
- `GET /payments/:bookingId` - Get payment status

See individual README files in `backend/` and `frontend/` for detailed documentation.

## 🧪 Testing

### Manual Testing Steps

1. **User Registration & Login**
   - Register as new user
   - Login with credentials
   - Verify token stored in localStorage

2. **Vehicle Browsing**
   - View all vehicles on home page
   - Use filters (type, price, location)
   - View vehicle details

3. **Booking Flow**
   - Select vehicle
   - Choose dates
   - Create booking
   - Process mock payment
   - Verify booking in dashboard

4. **Vendor Operations**
   - Register as vendor
   - Login and wait for approval
   - Add new vehicle
   - Manage vehicles
   - View and confirm bookings

5. **Admin Operations**
   - Login as admin
   - View statistics
   - Approve vendors
   - Monitor bookings

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rent-a-drive
JWT_SECRET=your-secret-key
NODE_ENV=development
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

### Changing Ports

**Backend:** Update `PORT` in backend `.env`

**Frontend:** Update `port` in `frontend/vite.config.js`

## 📝 Acceptance Criteria Checklist

✅ **User Registration & Authentication**
- Users can register with email/password
- Users can login and receive JWT token
- Role-based access control works

✅ **Vehicle Management**
- Public can view all vehicles
- Vendors can add/edit/delete vehicles
- Search and filter functionality works

✅ **Booking System**
- Users can create bookings
- Price calculation based on days
- Booking status management
- Payment integration (mock)

✅ **Vendor Workflow**
- Vendors can register
- Admin approval process
- Vehicle listing management
- Booking management

✅ **Admin Dashboard**
- View platform statistics
- Approve vendors
- Monitor bookings

✅ **Local Assets**
- Images loaded from local assets
- No external CDN dependencies

✅ **Mock Payment**
- Payment simulation works
- Booking status updates after payment

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
- Verify MongoDB is running
- Check `MONGODB_URI` in `.env`
- For Atlas, check network access

**Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend Issues

**API Connection Failed**
- Verify backend is running
- Check `VITE_API_URL` in `.env`
- Check browser console for errors

**Images Not Loading**
- Verify images in `/src/assets/cars/`
- Check file names match exactly
- Fallback images will be used

## 📦 Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

Deploy `frontend/dist` to static hosting (Netlify, Vercel, etc.)

## 🎓 College Submission Notes

This project demonstrates:
- Full-stack web development
- RESTful API design
- Authentication & Authorization
- Database modeling
- State management
- Form validation
- Responsive design
- Role-based access control

## 📄 License

MIT License - Free for educational use

## 👨‍💻 Development

Built with ❤️ for college project submission.

### Key Design Decisions
- JWT for stateless authentication
- MongoDB for flexible data schema
- React for component-based UI
- Tailwind for rapid styling
- Mock payment for demo purposes
- Local storage for images (simplicity)

## 🤝 Contributing

This is a college project, but suggestions are welcome!

## 📧 Support

For issues or questions, refer to:
- Backend README: `/backend/README.md`
- Frontend README: `/frontend/README.md`

---

**Note:** This is a demonstration project for educational purposes. Not intended for production use without proper security enhancements.
