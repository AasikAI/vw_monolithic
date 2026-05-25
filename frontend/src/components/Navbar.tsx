import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Navbar = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="text-xl font-bold tracking-tight text-white">
          AutoHaus
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-accent' : 'text-slate-300 hover:text-white')}>
            Home
          </NavLink>
          <NavLink to="/vehicles" className={({ isActive }) => (isActive ? 'text-accent' : 'text-slate-300 hover:text-white')}>
            Vehicles
          </NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'text-accent' : 'text-slate-300 hover:text-white')}>
                Dashboard
              </NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className={({ isActive }) => (isActive ? 'text-accent' : 'text-slate-300 hover:text-white')}>
                  Admin
                </NavLink>
              )}
              <button onClick={handleLogout} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/auth" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
