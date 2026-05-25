import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import VehicleCard from '../components/VehicleCard';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const categories = ['SUV', 'Sedan', 'Hatchback', 'Electric', 'Performance'];

const Vehicles = () => {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadVehicles = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({ search, type: typeFilter, sortBy, page: page.toString(), limit: '9' });
      const response = await api.get(`/vehicles?${query.toString()}`);
      setVehicles(response.data.data.vehicles);
      setTotalPages(response.data.data.pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, [search, typeFilter, sortBy, page]);

  return (
    <section className="space-y-12">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Vehicle catalog</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Find your next ride</h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search models"
              className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-accent"
            />
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-accent">
              <option value="">All types</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-accent">
              <option value="newest">Newest</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <motion.div key={vehicle._id} whileHover={{ y: -5 }}>
              <VehicleCard id={vehicle._id} name={vehicle.name} category={vehicle.category} price={vehicle.price} image={vehicle.images[0]} type={vehicle.type} />
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-3">
        <button disabled={page <= 1} onClick={() => setPage((value) => Math.max(value - 1, 1))} className="btn-glass disabled:opacity-40">
          Previous
        </button>
        <span className="text-sm text-slate-300">Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage((value) => Math.min(value + 1, totalPages))} className="btn-glass disabled:opacity-40">
          Next
        </button>
      </div>
    </section>
  );
};

export default Vehicles;
