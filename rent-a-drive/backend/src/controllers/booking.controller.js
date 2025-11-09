// File: /backend/src/controllers/booking.controller.js
// Booking controller

import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import Vendor from '../models/Vendor.js';
import { sendBookingConfirmation, sendCancellationEmail } from '../utils/email.js';

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private (USER)
export const createBooking = async (req, res) => {
  try {
    const { vehicleId, startDate, endDate } = req.body;

    // Get vehicle
    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found'
      });
    }

    if (!vehicle.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle is not available'
      });
    }

    // Calculate days and total price
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    const totalPrice = vehicle.pricePerDay * days;

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      vehicle: vehicleId,
      vendor: vehicle.vendor,
      startDate,
      endDate,
      totalPrice
    });

    // Populate booking details
    const populatedBooking = await Booking.findById(booking._id)
      .populate('vehicle', 'title image')
      .populate('user', 'name email');

    res.status(201).json({
      success: true,
      data: populatedBooking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/user
// @access  Private (USER)
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('vehicle', 'title image type pricePerDay')
      .populate('vendor', 'businessName')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get vendor bookings
// @route   GET /api/bookings/vendor
// @access  Private (VENDOR)
export const getVendorBookings = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id });

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor profile not found'
      });
    }

    const bookings = await Booking.find({ vendor: vendor._id })
      .populate('vehicle', 'title image type pricePerDay')
      .populate('user', 'name email')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all bookings (admin)
// @route   GET /api/bookings/admin
// @access  Private (ADMIN)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('vehicle', 'title image type pricePerDay')
      .populate('user', 'name email')
      .populate('vendor', 'businessName')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Confirm booking
// @route   PUT /api/bookings/:id/confirm
// @access  Private (VENDOR/ADMIN)
export const confirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('vehicle', 'title')
      .populate('user', 'email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if vendor owns this booking
    if (req.user.role === 'VENDOR') {
      const vendor = await Vendor.findOne({ user: req.user._id });
      if (!vendor || booking.vendor.toString() !== vendor._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized'
        });
      }
    }

    booking.status = 'confirmed';
    await booking.save();

    // Send confirmation email
    await sendBookingConfirmation(booking.user.email, {
      vehicleName: booking.vehicle.title,
      startDate: booking.startDate.toDateString(),
      endDate: booking.endDate.toDateString(),
      totalPrice: booking.totalPrice
    });

    res.status(200).json({
      success: true,
      data: booking,
      message: 'Booking confirmed successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private (USER/VENDOR/ADMIN)
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('vehicle', 'title')
      .populate('user', 'email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check authorization
    const isOwner = booking.user._id.toString() === req.user._id.toString();
    const isVendor = req.user.role === 'VENDOR';
    const isAdmin = req.user.role === 'ADMIN';

    if (!isOwner && !isVendor && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Send cancellation email
    await sendCancellationEmail(booking.user.email, {
      vehicleName: booking.vehicle.title,
      bookingId: booking._id
    });

    res.status(200).json({
      success: true,
      data: booking,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
