import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { FiMenu, FiX, FiLogOut, FiUser } from 'react-icons/fi';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="font-bold text-2xl text-blue-600">
            VW
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/vehicles" className="hover:text-blue-600 transition">
              Vehicles
            </Link>
            {isAuthenticated && user?.role === 'admin' && (
              <Link to="/admin" className="hover:text-blue-600 transition">
                Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex gap-4 items-center">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2">
                  <FiUser />
                  <span>{user?.name}</span>
                </div>
                <Link
                  to="/profile"
                  className="px-4 py-2 border border-blue-600 rounded-lg hover:bg-blue-50"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border border-blue-600 rounded-lg hover:bg-blue-50"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4 flex flex-col gap-4"
          >
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/vehicles" onClick={() => setIsOpen(false)}>
              Vehicles
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => setIsOpen(false)}>
                  Profile
                </Link>
                <button onClick={handleLogout} className="text-left text-red-600">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
                <Link to="/register" onClick={() => setIsOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
};
