// File: /backend/src/controllers/payment.controller.js
// Payment controller (Mock implementation)

import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';

// @desc    Process mock payment
// @route   POST /api/payments/mock
// @access  Private
export const processMockPayment = async (req, res) => {
  try {
    const { bookingId } = req.body;

    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID is required'
      });
    }

    // Find booking
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Check if already paid
    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'Booking already paid'
      });
    }

    // Mock payment processing
    console.log(`\n💳 MOCK PAYMENT PROCESSING`);
    console.log(`Booking ID: ${bookingId}`);
    console.log(`Amount: ₹${booking.totalPrice}`);
    console.log(`Payment Status: SUCCESS\n`);

    // Update booking status
    booking.paymentStatus = 'paid';
    booking.status = 'confirmed';
    await booking.save();

    // Update vehicle availability (optional: could be handled differently)
    // For simplicity, we're not changing availability here

    res.status(200).json({
      success: true,
      data: booking,
      message: 'Payment processed successfully (Demo Mode)'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get payment status
// @route   GET /api/payments/:bookingId
// @access  Private
export const getPaymentStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId)
      .select('paymentStatus totalPrice status');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        bookingId: booking._id,
        paymentStatus: booking.paymentStatus,
        bookingStatus: booking.status,
        amount: booking.totalPrice
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
