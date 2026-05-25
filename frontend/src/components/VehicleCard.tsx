import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiStar } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { Vehicle } from '../store/vehicleStore';
import { useState, useEffect } from 'react';
import { wishlistService } from '../services/wishlistService';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      checkWishlist();
    }
  }, [isAuthenticated, vehicle._id]);

  const checkWishlist = async () => {
    try {
      const response = await wishlistService.checkWishlist(vehicle._id);
      setIsWishlisted(response.isInWishlist);
    } catch {
      // Ignore errors
    }
  };

  const toggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist');
      return;
    }

    try {
      if (isWishlisted) {
        await wishlistService.removeFromWishlist(vehicle._id);
        setIsWishlisted(false);
        toast.success('Removed from wishlist');
      } else {
        await wishlistService.addToWishlist(vehicle._id);
        setIsWishlisted(true);
        toast.success('Added to wishlist');
      }
    } catch {
      toast.error('Error updating wishlist');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all"
    >
      <div className="relative overflow-hidden h-48 bg-gray-200">
        <img
          src={vehicle.images[0] || 'https://via.placeholder.com/400x300'}
          alt={vehicle.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <button
          onClick={toggleWishlist}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          {isWishlisted ? (
            <FaHeart className="text-red-600 text-xl" />
          ) : (
            <FiHeart className="text-gray-600 text-xl" />
          )}
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">{vehicle.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{vehicle.model}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ${vehicle.price.toLocaleString()}
          </span>
          <div className="flex items-center gap-1">
            <FiStar className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{vehicle.rating}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-4">
          <div>• {vehicle.fuel}</div>
          <div>• {vehicle.transmission}</div>
          <div>• {vehicle.horsepower}hp</div>
          <div>• {vehicle.seating} seats</div>
        </div>

        <Link
          to={`/vehicles/${vehicle._id}`}
          className="block w-full text-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};
