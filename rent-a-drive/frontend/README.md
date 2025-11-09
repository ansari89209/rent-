# Rent-A-Drive Frontend

Frontend application for the Car Rental Platform built with React, Vite, and Tailwind CSS.

## 🚀 Features

- Modern React application with Vite
- Responsive design with Tailwind CSS
- Role-based dashboards (USER, VENDOR, ADMIN)
- Vehicle browsing with filters
- Booking management
- Mock payment integration
- Form validation with React Hook Form + Zod

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running (see backend README)

## 🛠️ Installation

1. Navigate to frontend directory:
```bash
cd frontend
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
VITE_API_URL=http://localhost:5000/api
```

## 🎨 Asset Setup

Place your car images in the `/src/assets/cars/` directory with the following names:
- `hector.png` - MG Hector
- `ameo.png` - Volkswagen Ameo
- `citroen.png` - Citroen C3
- `polo.png` - Volkswagen Polo
- `logo.png` - App logo (in `/src/assets/`)

**Note:** If you don't have these images, placeholder images will be used automatically.

## 🏃 Running the Application

### Development mode:
```bash
npm run dev
```

The app will start on `http://localhost:3000`

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## 📱 Application Structure

### Public Pages
- **Home** (`/`) - Landing page with vehicle listings
- **Vehicle Detail** (`/vehicles/:id`) - Detailed view of a vehicle with booking
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration

### Protected Pages
- **User Dashboard** (`/user/dashboard`) - View and manage bookings
- **Vendor Dashboard** (`/vendor/dashboard`) - Manage vehicles and bookings
- **Admin Dashboard** (`/admin/dashboard`) - Platform management

## 🔐 Demo Accounts

Use these accounts for testing (after running backend seed script):

**Admin:**
- Email: `admin@example.com`
- Password: `Admin@123`

**Vendor:**
- Email: `vendor@example.com`
- Password: `Vendor@123`

**User:**
- Email: `user@example.com`
- Password: `User@123`

## 🎯 User Flows

### As a User:
1. Register/Login as USER
2. Browse available vehicles
3. Filter by type, price, location
4. View vehicle details
5. Book a vehicle with dates
6. Process mock payment
7. View bookings in dashboard
8. Cancel bookings

### As a Vendor:
1. Register/Login as VENDOR
2. Wait for admin approval
3. Add vehicles with details
4. Manage vehicle listings
5. View incoming bookings
6. Confirm bookings
7. Track booking history

### As an Admin:
1. Login as ADMIN
2. View platform statistics
3. Approve vendor applications
4. Monitor all bookings
5. Manage platform operations

## 📁 Project Structure

```
frontend/
├── src/
│   ├── assets/          # Images and static files
│   │   ├── cars/        # Vehicle images
│   │   └── logo.png     # App logo
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── VehicleCard.jsx
│   │   ├── BookingForm.jsx
│   │   ├── FilterBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── VehicleDetail.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── VendorDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/        # API services
│   │   ├── api.js
│   │   ├── auth.service.js
│   │   ├── vehicle.service.js
│   │   └── booking.service.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── .env                 # Environment variables
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## 🎨 Styling

The app uses Tailwind CSS with a custom color scheme:
- Primary: Green shades for CTAs and highlights
- Background: Light gray (#f9fafb)
- Cards: White with shadows

Custom utility classes are defined in `index.css`:
- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary buttons
- `.input-field` - Form inputs
- `.card` - Card containers

## 🔧 Configuration

### Changing API URL
Update `VITE_API_URL` in `.env` file to point to your backend server.

### Changing Port
Update port in `vite.config.js`:
```js
server: {
  port: 3000, // Change this
  open: true
}
```

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### API connection failed
- Verify backend is running on correct port
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors

### Images not loading
- Verify images exist in `/src/assets/cars/`
- Check image file names match exactly
- Fallback to placeholder if images missing

### Login fails
- Verify backend is running
- Check network tab for API errors
- Verify credentials are correct
- Clear localStorage and try again

## 📦 Build Output

Production build will be created in `/dist` directory:
```bash
npm run build
```

To serve the production build locally:
```bash
npm run preview
```

## 🚀 Deployment

For production deployment:

1. Build the app:
```bash
npm run build
```

2. Serve the `/dist` folder using any static hosting:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront

3. Update `VITE_API_URL` to production backend URL before building.

## 📄 License

MIT

## 👥 Support

For issues or questions, please refer to the project documentation.
