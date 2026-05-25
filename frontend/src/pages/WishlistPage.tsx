import { useState, useEffect } from 'react';
import { wishlistService } from '../services/wishlistService';
import { VehicleCard } from '../components/VehicleCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export const WishlistPage = () => {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistService.getWishlist();
      setWishlist(response.wishlist);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemove = async (vehicleId: string) => {
    try {
      await wishlistService.removeFromWishlist(vehicleId);
      setWishlist(wishlist.filter((item) => item.vehicleId._id !== vehicleId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove from wishlist');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

        {isLoading ? (
          <LoadingSpinner />
        ) : wishlist.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">Your wishlist is empty</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {wishlist.map((item) => (
              <div key={item._id} className="bg-white rounded-lg shadow-lg p-6 flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{item.vehicleId.name}</h3>
                  <p className="text-gray-600">${item.vehicleId.price.toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleRemove(item.vehicleId._id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
