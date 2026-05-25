import { useEffect, useState } from 'react';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const Admin = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdmin = async () => {
      setLoading(true);
      try {
        const [analyticsRes, usersRes] = await Promise.all([api.get('/admin/analytics'), api.get('/admin/users')]);
        setAnalytics(analyticsRes.data.data);
        setUsers(usersRes.data.data);
      } catch (error) {
        toast.error('Admin data failed to load');
      } finally {
        setLoading(false);
      }
    };
    loadAdmin();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers((prev) => prev.filter((user) => user._id !== id));
      toast.success('User removed');
    } catch (error) {
      toast.error('Unable to remove user');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <section className="space-y-10">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
        <h1 className="text-3xl font-semibold text-white">Admin panel</h1>
        <p className="mt-3 text-slate-400">Monitor platform activity and manage inventory across your showcase.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {[
          { label: 'Users', value: analytics?.totalUsers },
          { label: 'Vehicles', value: analytics?.totalVehicles },
          { label: 'Bookings', value: analytics?.totalBookings },
        ].map((item) => (
          <div key={item.label} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glass">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">{item.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{item.value ?? '-'}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
        <h2 className="text-xl font-semibold text-white">User management</h2>
        <div className="mt-6 space-y-4">
          {users.map((user) => (
            <div key={user._id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">{user.name}</p>
                <p className="text-sm text-slate-400">{user.email}</p>
                <p className="text-sm text-slate-400">Role: {user.role}</p>
              </div>
              <button onClick={() => handleDelete(user._id)} className="rounded-full border border-red-400/20 bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Admin;
