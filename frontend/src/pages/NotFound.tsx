import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-16 text-center shadow-glass">
    <p className="text-sm uppercase tracking-[0.3em] text-accent">Page not found</p>
    <h1 className="mt-4 text-5xl font-semibold text-white">404</h1>
    <p className="mt-4 text-slate-400">The route you are looking for does not exist. Return to the showroom or browse the vehicle catalog.</p>
    <Link to="/" className="btn-glass mt-8 inline-block">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
