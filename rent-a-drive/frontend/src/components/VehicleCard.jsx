// File: /frontend/src/components/VehicleCard.jsx
// Vehicle card component for displaying vehicle information

import { Link } from 'react-router-dom';

const VehicleCard = ({ vehicle }) => {
  // Try to import the local image, fallback to default
  const getImageSrc = () => {
    try {
      // Extract filename from path like '/assets/cars/hector.png'
      const imagePath = vehicle.image;
      if (imagePath.startsWith('/assets/cars/')) {
        const filename = imagePath.split('/').pop();
        return new URL(`../assets/cars/${filename}`, import.meta.url).href;
      }
      return vehicle.image;
    } catch (error) {
      console.error('Error loading image:', error);
      return 'https://via.placeholder.com/300x200?text=Car+Image';
    }
  };

  return (
    <div 
      className="rounded-2xl overflow-hidden transition-all duration-500 transform hover:scale-105"
      style={{
        background: 'white',
        boxShadow: '0 4px 6px rgba(254, 98, 68, 0.1)',
        border: '2px solid rgba(254, 98, 68, 0.1)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(254, 98, 68, 0.3)';
        e.currentTarget.style.borderColor = '#FE6244';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(254, 98, 68, 0.1)';
        e.currentTarget.style.borderColor = 'rgba(254, 98, 68, 0.1)';
      }}
    >
      <div className="relative overflow-hidden group">
        <div 
          className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(254, 98, 68, 0.3) 0%, rgba(255, 120, 90, 0.3) 100%)',
          }}
        />
        <img
          src={getImageSrc()}
          alt={vehicle.title}
          className="w-full h-48 object-contain bg-gray-50 transform group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=Car+Image';
          }}
        />
        <div className="absolute top-3 right-3 z-20">
          <span 
            className={`px-4 py-2 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm ${
              vehicle.isAvailable 
                ? 'bg-green-500 text-white' 
                : 'bg-red-500 text-white'
            }`}
            style={{
              boxShadow: vehicle.isAvailable 
                ? '0 4px 12px rgba(34, 197, 94, 0.4)' 
                : '0 4px 12px rgba(239, 68, 68, 0.4)',
            }}
          >
            {vehicle.isAvailable ? '✓ Available' : '✗ Not Available'}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 
          className="text-xl font-bold mb-2 line-clamp-1"
          style={{ color: '#FE6244' }}
        >
          {vehicle.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {vehicle.description}
        </p>

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span 
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow-sm"
            style={{
              background: 'linear-gradient(135deg, #FE6244 0%, #ff785a 100%)',
            }}
          >
            {vehicle.type}
          </span>
          <span 
            className="px-3 py-1.5 rounded-lg text-xs font-semibold"
            style={{
              background: 'rgba(254, 98, 68, 0.1)',
              color: '#FE6244',
            }}
          >
            {vehicle.transmission}
          </span>
        </div>

        <div 
          className="flex items-center justify-between mb-4 p-4 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, rgba(254, 98, 68, 0.05) 0%, rgba(255, 120, 90, 0.05) 100%)',
            border: '1px solid rgba(254, 98, 68, 0.2)',
          }}
        >
          <div>
            <p 
              className="text-3xl font-extrabold"
              style={{
                background: 'linear-gradient(135deg, #FE6244 0%, #ff785a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ₹{vehicle.pricePerDay}
            </p>
            <p 
              className="text-xs font-medium"
              style={{ color: '#FE6244' }}
            >
              per day
            </p>
          </div>
          <div 
            className="text-sm font-medium flex items-center gap-1"
            style={{ color: '#FE6244' }}
          >
            <span className="text-lg">📍</span>
            {vehicle.location}
          </div>
        </div>

        <Link
          to={`/vehicles/${vehicle._id}`}
          className="block w-full text-center py-3 rounded-xl font-bold text-white transition-all duration-300 transform shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #FE6244 0%, #ff785a 100%)',
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 10px 25px rgba(254, 98, 68, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
          }}
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default VehicleCard;