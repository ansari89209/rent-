// File: /frontend/src/components/Navbar.jsx
// Navigation bar component

import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.service';
import logo from '../assets/logo.jpeg'

const Navbar = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const isAuthenticated = authService.isAuthenticated();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    
    switch (user.role) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'VENDOR':
        return '/vendor/dashboard';
      case 'USER':
        return '/user/dashboard';
      default:
        return '/';
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden">
              <img 
                src={logo} 
                alt="Rent-A-Drive Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-gray-800">Rent-A-Drive</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-700 transition-colors"
              style={{ 
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.target.style.color = '#62109F'}
              onMouseLeave={(e) => e.target.style.color = ''}
            >
              Home
            </Link>
            <Link 
              to="/?section=vehicles" 
              className="text-gray-700 transition-colors"
              style={{ 
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.target.style.color = '#62109F'}
              onMouseLeave={(e) => e.target.style.color = ''}
            >
              Vehicles
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to={getDashboardLink()} 
                  className="text-gray-700 transition-colors"
                  style={{ 
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#62109F'}
                  onMouseLeave={(e) => e.target.style.color = ''}
                >
                  Dashboard
                </Link>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">
                    {user?.name} ({user?.role})
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: '#62109F',
                      color: 'white',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#4d0c7f';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#62109F';
                    }}
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: '#62109F',
                    color: 'white',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#4d0c7f';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#62109F';
                  }}
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: '#62109F',
                    color: 'white',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#4d0c7f';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#62109F';
                  }}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            {isAuthenticated ? (
              <button 
                onClick={handleLogout} 
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor: '#62109F',
                  color: 'white',
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#4d0c7f';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#62109F';
                }}
              >
                Logout
              </button>
            ) : (
              <Link 
                to="/login" 
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor: '#62109F',
                  color: 'white',
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#4d0c7f';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#62109F';
                }}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;