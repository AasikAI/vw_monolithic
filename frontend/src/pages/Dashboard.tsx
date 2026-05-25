import { useEffect, useState } from 'react';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const [bookings, setBookings] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [bookingsRes, wishlistRes] = await Promise.all([api.get('/bookings/me'), api.get('/wishlist')]);
        setBookings(bookingsRes.data.data);
        setWishlist(wishlistRes.data.data.vehicles || []);
      } catch (error) {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (!user) return null;

  return (
    <section className="space-y-10">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
        <h1 className="text-3xl font-semibold text-white">Welcome back, {user.name}</h1>
        <p className="mt-3 text-slate-400">Manage your profile, saved vehicles, and test drive plans from one place.</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
            <h2 className="text-xl font-semibold text-white">Recent bookings</h2>
            {bookings.length === 0 ? (
              <p className="text-slate-400">No test drive bookings yet.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking._id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                    <p className="font-semibold text-white">{booking.vehicle.name}</p>
                    <p className="text-sm text-slate-400">{new Date(booking.appointmentDate).toLocaleDateString()}</p>
                    <p className="text-sm text-slate-400">Status: {booking.status}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
            <h2 className="text-xl font-semibold text-white">Wishlist</h2>
            {wishlist.length === 0 ? (
              <p className="text-slate-400">No saved vehicles yet.</p>
            ) : (
              <div className="space-y-4">
                {wishlist.map((vehicle) => (
                  <div key={vehicle._id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                    <p className="font-semibold text-white">{vehicle.name}</p>
                    <p className="text-sm text-slate-400">{vehicle.category}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
