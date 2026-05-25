import { Link } from 'react-router-dom';

interface VehicleCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  type: string;
}

const VehicleCard = ({ id, name, category, price, image, type }: VehicleCardProps) => (
  <Link to={`/vehicles/${id}`} className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-glass transition hover:-translate-y-1 hover:border-accent/40 hover:bg-slate-900">
    <div className="relative h-56 overflow-hidden bg-slate-800">
      <img src={image} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute left-4 top-4 rounded-full bg-accent/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950">
        {type}
      </span>
    </div>
    <div className="space-y-3 p-5">
      <div>
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="text-sm text-slate-400">{category}</p>
      </div>
      <p className="text-xl font-semibold text-white">${price.toLocaleString()}</p>
    </div>
  </Link>
);

export default VehicleCard;
