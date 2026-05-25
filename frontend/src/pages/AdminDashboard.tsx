import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { vehicleService } from '../services/vehicleService';
import { bookingService } from '../services/bookingService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [newVehicle, setNewVehicle] = useState({
    name: '',
    model: '',
    year: 2024,
    type: 'SUV',
    price: 0,
    engine: '',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 0,
    torque: 0,
    acceleration: 0,
    topSpeed: 0,
    fuelEfficiency: 0,
    seating: 5,
    description: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, vehiclesRes, bookingsRes] = await Promise.all([
        adminService.getDashboardStats(),
        vehicleService.getVehicles({ limit: 100 }),
        bookingService.getAllBookings(),
      ]);
      setStats(statsRes);
      setVehicles(vehiclesRes.vehicles);
      setBookings(bookingsRes.bookings);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await vehicleService.createVehicle(newVehicle);
      toast.success('Vehicle added successfully');
      setNewVehicle({
        name: '',
        model: '',
        year: 2024,
        type: 'SUV',
        price: 0,
        engine: '',
        fuel: 'Petrol',
        transmission: 'Automatic',
        horsepower: 0,
        torque: 0,
        acceleration: 0,
        topSpeed: 0,
        fuelEfficiency: 0,
        seating: 5,
        description: '',
      });
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add vehicle');
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          {['dashboard', 'vehicles', 'bookings', 'add-vehicle'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-bold transition capitalize ${
                activeTab === tab
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Users</h3>
              <p className="text-3xl font-bold">{stats.totalUsers}</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Vehicles</h3>
              <p className="text-3xl font-bold">{stats.totalVehicles}</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Bookings</h3>
              <p className="text-3xl font-bold">{stats.totalBookings}</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Confirmed Bookings</h3>
              <p className="text-3xl font-bold text-green-600">{stats.bookingsByStatus?.confirmed || 0}</p>
            </div>
          </motion.div>
        )}

        {/* Vehicles Tab */}
        {activeTab === 'vehicles' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Manage Vehicles</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Type</th>
                    <th className="text-left py-3 px-4">Price</th>
                    <th className="text-left py-3 px-4">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((vehicle) => (
                    <tr key={vehicle._id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{vehicle.name}</td>
                      <td className="py-3 px-4">{vehicle.type}</td>
                      <td className="py-3 px-4">${vehicle.price.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          vehicle.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {vehicle.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Manage Bookings</h2>
            <div className="space-y-4">
              {bookings.slice(0, 10).map((booking) => (
                <div key={booking._id} className="border rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{booking.vehicleId?.name}</h3>
                    <p className="text-sm text-gray-600">{booking.userDetails?.name}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-white font-bold ${
                    booking.status === 'confirmed' ? 'bg-green-600' :
                    booking.status === 'pending' ? 'bg-yellow-600' :
                    booking.status === 'completed' ? 'bg-blue-600' :
                    'bg-red-600'
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Add Vehicle Tab */}
        {activeTab === 'add-vehicle' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Add New Vehicle</h2>
            <form onSubmit={handleAddVehicle} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                required
                value={newVehicle.name}
                onChange={(e) => setNewVehicle({ ...newVehicle, name: e.target.value })}
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Model"
                required
                value={newVehicle.model}
                onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Price"
                required
                value={newVehicle.price}
                onChange={(e) => setNewVehicle({ ...newVehicle, price: parseInt(e.target.value) })}
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Engine"
                required
                value={newVehicle.engine}
                onChange={(e) => setNewVehicle({ ...newVehicle, engine: e.target.value })}
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Horsepower"
                required
                value={newVehicle.horsepower}
                onChange={(e) => setNewVehicle({ ...newVehicle, horsepower: parseInt(e.target.value) })}
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Top Speed"
                required
                value={newVehicle.topSpeed}
                onChange={(e) => setNewVehicle({ ...newVehicle, topSpeed: parseInt(e.target.value) })}
                className="px-4 py-2 border rounded-lg"
              />
              <textarea
                placeholder="Description"
                required
                value={newVehicle.description}
                onChange={(e) => setNewVehicle({ ...newVehicle, description: e.target.value })}
                className="px-4 py-2 border rounded-lg col-span-2"
                rows={4}
              ></textarea>
              <button
                type="submit"
                className="col-span-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700"
              >
                Add Vehicle
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
};
