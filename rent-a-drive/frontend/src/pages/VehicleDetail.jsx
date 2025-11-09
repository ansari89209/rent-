// File: /frontend/src/pages/VehicleDetail.jsx
// Vehicle detail page with booking functionality

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vehicleService } from '../services/vehicle.service';
import { bookingService } from '../services/booking.service';
import { authService } from '../services/auth.service';
import BookingForm from '../components/BookingForm';

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');

  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchVehicle();
  }, [id]);

  const fetchVehicle = async () => {
    try {
      setLoading(true);
      const response = await vehicleService.getVehicle(id);
      setVehicle(response.data);
    } catch (err) {
      setError('Failed to load vehicle details');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (data) => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    try {
      setBookingLoading(true);
      const response = await bookingService.createBooking({
        vehicleId: vehicle._id,
        ...data
      });

      if (response.success) {
        alert('Booking created successfully! Redirecting to payment...');
        
        // Process mock payment
        const paymentResponse = await bookingService.processMockPayment(response.data._id);
        
        if (paymentResponse.success) {
          alert('Payment successful! Your booking is confirmed.');
          navigate('/user/dashboard');
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const getImageSrc = () => {
    try {
      if (vehicle.image.startsWith('/assets/cars/')) {
        const filename = vehicle.image.split('/').pop();
        return new URL(`../assets/cars/${filename}`, import.meta.url).href;
      }
      return vehicle.image;
    } catch (error) {
      return 'https://via.placeholder.com/800x600?text=Car+Image';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="mt-4">Loading vehicle details...</p>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-red-600">{error || 'Vehicle not found'}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Vehicle Information */}
        <div className="lg:col-span-2">
          <div className="card">
            <img
              src={getImageSrc()}
              alt={vehicle.title}
              className="w-full h-96 object-contain rounded-lg bg-gray-50 mb-6"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x600?text=Car+Image';
              }}
            />

            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-800">{vehicle.title}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                vehicle.isAvailable 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {vehicle.isAvailable ? 'Available' : 'Not Available'}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-gray-600 leading-relaxed">{vehicle.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Type</p>
                <p className="font-semibold">{vehicle.type}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Transmission</p>
                <p className="font-semibold">{vehicle.transmission}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Fuel Type</p>
                <p className="font-semibold">{vehicle.fuelType}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Registration</p>
                <p className="font-semibold">{vehicle.registrationNumber}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Location</p>
                <p className="font-semibold">{vehicle.location}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Price Per Day</p>
                <p className="font-semibold text-primary-600 text-xl">₹{vehicle.pricePerDay}</p>
              </div>
            </div>

            {vehicle.vendor?.businessName && (
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">Provided by</p>
                <p className="font-semibold">{vehicle.vendor.businessName}</p>
              </div>
            )}
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-1">
          {user?.role === 'USER' ? (
            <BookingForm
              vehicle={vehicle}
              onSubmit={handleBooking}
              loading={bookingLoading}
            />
          ) : !user ? (
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Book this Vehicle</h3>
              <p className="text-gray-600 mb-4">Please login to book this vehicle</p>
              <button
                onClick={() => navigate('/login')}
                className="w-full btn-primary"
              >
                Login to Book
              </button>
            </div>
          ) : (
            <div className="card">
              <p className="text-gray-600">Only users can book vehicles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
