import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { vehicleService } from '../services/vehicleService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { VehicleCard } from '../components/VehicleCard';
import { Vehicle } from '../store/vehicleStore';
import { FiHeart, FiPhone, FiCalendar, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export const VehicleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [related, setRelated] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) return;
      try {
        const response = await vehicleService.getVehicleById(id);
        setVehicle(response.vehicle);
        setRelated(response.related);
      } catch (error) {
        console.error('Error fetching vehicle:', error);
        toast.error('Failed to load vehicle details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  const handleBookTestDrive = () => {
    if (!isAuthenticated) {
      toast.error('Please login to book a test drive');
      navigate('/login');
      return;
    }
    setShowBookingForm(true);
  };

  if (isLoading) return <LoadingSpinner />;

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Vehicle Not Found</h1>
          <button
            onClick={() => navigate('/vehicles')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Vehicles
          </button>
        </div>
      </div>
    );
  }

  const specs = [
    { label: 'Engine', value: vehicle.engine },
    { label: 'Horsepower', value: `${vehicle.horsepower} hp` },
    { label: 'Torque', value: `${vehicle.torque} Nm` },
    { label: 'Acceleration', value: `${vehicle.acceleration}s (0-100)` },
    { label: 'Top Speed', value: `${vehicle.topSpeed} km/h` },
    { label: 'Fuel Efficiency', value: `${vehicle.fuelEfficiency} km/l` },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg overflow-hidden mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <img
                src={vehicle.images[0] || 'https://via.placeholder.com/600x400'}
                alt={vehicle.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Details */}
            <div>
              <h1 className="text-4xl font-bold mb-2">{vehicle.name}</h1>
              <p className="text-gray-600 text-xl mb-6">{vehicle.model} {vehicle.year}</p>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-blue-600">${vehicle.price.toLocaleString()}</span>
                <span className="text-gray-600">Starting price</span>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">{vehicle.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Fuel Type</p>
                  <p className="text-lg font-bold">{vehicle.fuel}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Transmission</p>
                  <p className="text-lg font-bold">{vehicle.transmission}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Seating</p>
                  <p className="text-lg font-bold">{vehicle.seating} Seats</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="text-lg font-bold">{vehicle.rating} ⭐</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleBookTestDrive}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
                >
                  <FiCalendar /> Book Test Drive
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition">
                  <FiHeart /> Wishlist
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-8">Specifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {specs.map((spec, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">{spec.label}</p>
                <p className="text-lg font-bold">{spec.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vehicle.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Related Vehicles */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold mb-8">Similar Vehicles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((v) => (
                <VehicleCard key={v._id} vehicle={v} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
