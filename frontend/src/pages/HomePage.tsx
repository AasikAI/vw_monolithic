import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VehicleCard } from '../components/VehicleCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { vehicleService } from '../services/vehicleService';
import { Vehicle } from '../store/vehicleStore';
import { FiArrowRight, FiZap, FiAward, FiTrendingUp } from 'react-icons/fi';

export const HomePage = () => {
  const [featured, setFeatured] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await vehicleService.getVehicles({ limit: 6 });
        setFeatured(response.vehicles);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-r from-blue-900 to-blue-700 text-white flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Experience Premium Automotive Excellence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-blue-100"
          >
            Discover our collection of premium vehicles designed for your lifestyle
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/vehicles"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2"
            >
              Explore Vehicles <FiArrowRight />
            </Link>
            <button className="px-8 py-4 border-2 border-white rounded-lg font-bold hover:bg-white hover:text-blue-600 transition">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Why Choose Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiZap, title: 'Premium Quality', desc: 'High-performance vehicles with cutting-edge technology' },
              { icon: FiAward, title: 'Expert Service', desc: 'Dedicated support for all your automotive needs' },
              { icon: FiTrendingUp, title: 'Best Value', desc: 'Competitive pricing with exceptional features' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card p-8 text-center"
              >
                <feature.icon className="text-4xl text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Featured Vehicles</h2>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((vehicle) => (
                <VehicleCard key={vehicle._id} vehicle={vehicle} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/vehicles"
              className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
            >
              View All Vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Dream Vehicle?</h2>
          <p className="text-lg mb-8">Book a test drive or get more information from our experts</p>
          <Link
            to="/vehicles"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
        </div>
      </section>
    </>
  );
};
