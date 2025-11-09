// File: /frontend/src/pages/AdminDashboard.jsx
// Admin dashboard for platform management

import { useState, useEffect } from 'react';
import { bookingService } from '../services/booking.service';
import api from '../services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('vendors');
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalVendors: 0,
    totalBookings: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    if (activeTab === 'vendors') {
      fetchVendors();
    } else {
      fetchBookings();
    }
  }, [activeTab]);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vendors');
      setVendors(response.data.data);
      setStats((prev) => ({ ...prev, totalVendors: response.data.count }));
    } catch (err) {
      console.error('Error fetching vendors:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getAllBookings();
      setBookings(response.data);
      
      // Calculate total revenue
      const totalRevenue = response.data
        .filter(b => b.paymentStatus === 'paid')
        .reduce((sum, b) => sum + b.totalPrice, 0);
      
      setStats((prev) => ({
        ...prev,
        totalBookings: response.data.length,
        totalRevenue
      }));
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveVendor = async (id) => {
    try {
      await api.put(`/vendors/${id}/approve`);
      alert('Vendor approved successfully');
      fetchVendors();
    } catch (err) {
      alert('Failed to approve vendor');
    }
  };

  const handleConfirmBooking = async (id) => {
    try {
      await bookingService.confirmBooking(id);
      alert('Booking confirmed');
      fetchBookings();
    } catch (err) {
      alert('Failed to confirm booking');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-lg font-semibold mb-2">Total Vendors</h3>
          <p className="text-4xl font-bold">{stats.totalVendors}</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-lg font-semibold mb-2">Total Bookings</h3>
          <p className="text-4xl font-bold">{stats.totalBookings}</p>
        </div>
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
          <p className="text-4xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab('vendors')}
          className={`pb-2 px-4 font-semibold ${
            activeTab === 'vendors'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600'
          }`}
        >
          Vendors
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`pb-2 px-4 font-semibold ${
            activeTab === 'bookings'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600'
          }`}
        >
          All Bookings
        </button>
      </div>

      {/* Vendors Tab */}
      {activeTab === 'vendors' && (
        <div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : vendors.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-600">No vendors registered yet</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {vendors.map((vendor) => (
                <div key={vendor._id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{vendor.businessName}</h3>
                      <p className="text-sm text-gray-600">Owner: {vendor.user.name}</p>
                      <p className="text-sm text-gray-600">Email: {vendor.user.email}</p>
                      <p className="text-sm text-gray-400">
                        Registered: {new Date(vendor.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        vendor.isApproved 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {vendor.isApproved ? 'Approved' : 'Pending'}
                      </span>
                      {!vendor.isApproved && (
                        <button
                          onClick={() => handleApproveVendor(vendor._id)}
                          className="btn-primary text-sm"
                        >
                          Approve
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-600">No bookings yet</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="card">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="font-semibold">Vehicle</h4>
                      <p className="text-sm text-gray-600">{booking.vehicle.title}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Customer</h4>
                      <p className="text-sm text-gray-600">{booking.user.name}</p>
                      <p className="text-sm text-gray-600">{booking.user.email}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Details</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm font-semibold text-primary-600">₹{booking.totalPrice}</p>
                      <div className="flex space-x-2 mt-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {booking.status}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {booking.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
