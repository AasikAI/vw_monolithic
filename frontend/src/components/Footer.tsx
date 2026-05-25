import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950 py-10 text-slate-400">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-8 md:flex-row md:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-white">AutoHaus Showcase</h2>
        <p className="max-w-md mt-3 text-sm leading-6 text-slate-400">
          An educational automotive showcase experience with premium styling, vehicle management, and booking workflows.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/">Landing</Link></li>
            <li><Link to="/vehicles">Catalog</Link></li>
            <li><Link to="/auth">Account</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Support</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Contact sales</li>
            <li>Booking info</li>
            <li>Privacy policy</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="mt-10 border-t border-white/10 py-6 text-center text-xs text-slate-500">
      © 2026 AutoHaus Showcase. Educational use only.
    </div>
  </footer>
);

export default Footer;
