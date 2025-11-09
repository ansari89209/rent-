// File: /frontend/src/pages/Home.jsx
// Home page with vehicle listings

import { useState, useEffect } from 'react';
import { vehicleService } from '../services/vehicle.service';
import VehicleCard from '../components/VehicleCard';
import FilterBar from '../components/FilterBar';

const Home = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch vehicles on component mount
  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async (filters = {}) => {
    try {
      setLoading(true);
      const response = await vehicleService.getVehicles(filters);
      setVehicles(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load vehicles');
      console.error('Error fetching vehicles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filters) => {
    fetchVehicles(filters);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Save <span className="text-yellow-300">big</span> with our car rental
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rent the car of your dreams. Unbeatable prices, unlimited miles,
            flexible pick-up options and much more.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="#vehicles" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Book Ride
            </a>
            <a href="#how-it-works" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Vehicles Section */}
      <section id="vehicles" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">
            Explore Our Vehicles
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Find the perfect car for your journey
          </p>

          {/* Filter Bar */}
          <FilterBar onFilterChange={handleFilterChange} />

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading vehicles...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {/* Vehicles Grid */}
          {!loading && !error && (
            <>
              {vehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {vehicles.map((vehicle) => (
                    <VehicleCard key={vehicle._id} vehicle={vehicle} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No vehicles found matching your criteria</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Choose a Vehicle</h3>
              <p className="text-gray-600">
                Browse our wide selection of cars and find the perfect one for your needs
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📅</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Book Your Dates</h3>
              <p className="text-gray-600">
                Select your pickup and drop-off dates, and complete the booking
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚗</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Hit the Road</h3>
              <p className="text-gray-600">
                Pick up your car and enjoy your journey with peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Rent-A-Drive. All rights reserved.</p>
          <p className="text-gray-400 text-sm mt-2">College Project - Demo Purpose Only</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
