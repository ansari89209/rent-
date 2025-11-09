// File: /frontend/src/services/booking.service.js
// Booking service

import api from './api';

export const bookingService = {
  // Create new booking
  createBooking: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  // Get user's bookings
  getUserBookings: async () => {
    const response = await api.get('/bookings/user');
    return response.data;
  },

  // Get vendor's bookings
  getVendorBookings: async () => {
    const response = await api.get('/bookings/vendor');
    return response.data;
  },

  // Get all bookings (ADMIN only)
  getAllBookings: async () => {
    const response = await api.get('/bookings/admin');
    return response.data;
  },

  // Confirm booking
  confirmBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/confirm`);
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/cancel`);
    return response.data;
  },

  // Process mock payment
  processMockPayment: async (bookingId) => {
    const response = await api.post('/payments/mock', { bookingId });
    return response.data;
  },

  // Get payment status
  getPaymentStatus: async (bookingId) => {
    const response = await api.get(`/payments/${bookingId}`);
    return response.data;
  }
};
