// File: /backend/src/models/Vehicle.js
// Vehicle model schema

import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  type: {
    type: String,
    required: [true, 'Vehicle type is required'],
    enum: ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Electric', 'Other']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Price per day is required'],
    min: 0
  },
  image: {
    type: String,
    default: '/assets/cars/default.png'
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
    default: 'Petrol'
  },
  transmission: {
    type: String,
    enum: ['Manual', 'Automatic'],
    default: 'Manual'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for search optimization
vehicleSchema.index({ title: 'text', description: 'text' });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

export default Vehicle;
