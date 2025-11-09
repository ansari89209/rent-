// File: /frontend/src/services/vehicle.service.js
// Vehicle service

import api from './api';

export const vehicleService = {
  // Get all vehicles with optional filters
  getVehicles: async (filters = {}) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    const response = await api.get(`/vehicles?${params.toString()}`);
    return response.data;
  },

  // Get single vehicle by ID
  getVehicle: async (id) => {
    const response = await api.get(`/vehicles/${id}`);
    return response.data;
  },

  // Create new vehicle (VENDOR only)
  createVehicle: async (vehicleData) => {
    const response = await api.post('/vehicles', vehicleData);
    return response.data;
  },

  // Update vehicle (VENDOR only)
  updateVehicle: async (id, vehicleData) => {
    const response = await api.put(`/vehicles/${id}`, vehicleData);
    return response.data;
  },

  // Delete vehicle (VENDOR only)
  deleteVehicle: async (id) => {
    const response = await api.delete(`/vehicles/${id}`);
    return response.data;
  },

  // Get vendor's vehicles
  getMyVehicles: async () => {
    const response = await api.get('/vehicles/vendor/my');
    return response.data;
  }
};
