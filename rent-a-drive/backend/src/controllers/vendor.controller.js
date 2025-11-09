// File: /backend/src/controllers/vendor.controller.js
// Vendor controller

import Vendor from '../models/Vendor.js';
import User from '../models/User.js';
import { sendVendorApproval } from '../utils/email.js';

// @desc    Apply to become a vendor
// @route   POST /api/vendors/apply
// @access  Private (USER)
export const applyVendor = async (req, res) => {
  try {
    const { businessName } = req.body;

    // Check if user already has a vendor profile
    const existingVendor = await Vendor.findOne({ user: req.user._id });
    if (existingVendor) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied as a vendor'
      });
    }

    // Create vendor profile
    const vendor = await Vendor.create({
      user: req.user._id,
      businessName
    });

    // Update user role to VENDOR
    await User.findByIdAndUpdate(req.user._id, { role: 'VENDOR' });

    res.status(201).json({
      success: true,
      data: vendor,
      message: 'Vendor application submitted successfully. Waiting for admin approval.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all vendors (for admin)
// @route   GET /api/vendors
// @access  Private (ADMIN)
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().populate('user', 'name email');

    res.status(200).json({
      success: true,
      count: vendors.length,
      data: vendors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Approve vendor
// @route   PUT /api/vendors/:id/approve
// @access  Private (ADMIN)
export const approveVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).populate('user', 'name email');

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor not found'
      });
    }

    // Send approval email
    await sendVendorApproval(vendor.user.email, vendor.businessName);

    res.status(200).json({
      success: true,
      data: vendor,
      message: 'Vendor approved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get vendor profile
// @route   GET /api/vendors/me
// @access  Private (VENDOR)
export const getMyVendorProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id }).populate('user', 'name email');

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor profile not found'
      });
    }

    res.status(200).json({
      success: true,
      data: vendor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
