import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import VehicleCard from '../components/VehicleCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await api.get('/vehicles?limit=6');
        setVehicles(response.data.data.vehicles);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  return (
    <section className="space-y-16">
      <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(244,162,97,0.2),_transparent_35%),rgba(15,23,42,0.95)] p-10 shadow-glass">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-accent/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Premium Automotive Experience
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Discover the future of driving with refined performance and electric innovation.
            </h1>
            <p className="max-w-xl text-slate-300">
              AutoHaus Showcase blends dynamic vehicle design, intelligent browsing, and seamless booking to deliver a premium interaction.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/vehicles" className="btn-glass inline-flex items-center justify-center">
                Explore Vehicles
              </Link>
              <a href="#highlights" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-100 transition hover:bg-white/10">
                See Highlights
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[16/10] overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900">
              <img
                src="https://via.placeholder.com/1000x650?text=AutoHaus+Showcase"
                alt="Automotive hero"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <section id="highlights" className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'Immersive Catalog', description: 'Browse electric, performance, and luxury vehicles with smart filters.' },
          { title: 'Smooth Booking', description: 'Schedule test drives and manage appointments in one secure dashboard.' },
          { title: 'Admin Control', description: 'Manage inventory, bookings, and users with a unified admin panel.' },
        ].map((item) => (
          <motion.article
            key={item.title}
            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glass"
            whileHover={{ y: -5 }}
          >
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-slate-400">{item.description}</p>
          </motion.article>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Featured vehicles</p>
            <h2 className="text-3xl font-semibold text-white">Signature collection</h2>
          </div>
          <Link to="/vehicles" className="text-sm font-semibold text-slate-200 transition hover:text-accent">
            View all vehicles
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle._id} id={vehicle._id} name={vehicle.name} category={vehicle.category} price={vehicle.price} image={vehicle.images[0]} type={vehicle.type} />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Why AutoHaus</p>
          <h2 className="text-3xl font-semibold text-white">A modern automotive showcase engineered for confident discovery.</h2>
          <p className="text-slate-400">Control inventory, compare vehicles, book test drives, and explore premium electric and performance models with clear, responsive interfaces.</p>
        </div>
        <div className="grid gap-4">
          {[
            'Inventory insights',
            'Premium search and filters',
            'Automotive booking flow',
            'Secure dashboard experience',
          ].map((text) => (
            <div key={text} className="rounded-3xl bg-slate-950/80 p-6">
              <p className="font-semibold text-white">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Home;
