import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const VehicleDetail = () => {
  const params = useParams();
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    const loadVehicle = async () => {
      try {
        const response = await api.get(`/vehicles/${params.id}`);
        setVehicle(response.data.data);
        setSelectedImage(response.data.data.images[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (params.id) loadVehicle();
  }, [params.id]);

  const handleWishlist = async () => {
    try {
      await api.post('/wishlist', { vehicleId: params.id });
      toast.success('Saved to wishlist');
    } catch (error) {
      toast.error('Action failed');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!vehicle) {
    return <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center text-slate-300">Vehicle not found.</div>;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glass">
          <img src={selectedImage} alt={vehicle.name} className="h-[420px] w-full rounded-[1.75rem] object-cover" />
          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            {vehicle.images.map((image: string) => (
              <button key={image} type="button" onClick={() => setSelectedImage(image)} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70">
                <img src={image} alt="gallery" className="h-24 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-accent">{vehicle.type}</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">{vehicle.name}</h1>
            </div>
            <p className="text-3xl font-semibold text-white">${vehicle.price.toLocaleString()}</p>
          </div>
          <p className="mt-5 text-slate-300">{vehicle.shortDescription}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {vehicle.features.map((feature: string) => (
              <div key={feature} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="font-semibold text-white">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Performance</p>
          <div className="mt-6 grid gap-4">
            {Object.entries(vehicle.performance).map(([key, value]) => (
              <div key={key} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">{key}</p>
                <p className="mt-2 text-lg font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Specifications</p>
          <div className="mt-6 space-y-3">
            {Object.entries(vehicle.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b border-white/10 pb-3 text-sm text-slate-300">
                <span>{key}</span>
                <span className="font-semibold text-white">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glass">
          <button onClick={handleWishlist} className="btn-glass w-full">
            Add to wishlist
          </button>
          <a href="/auth" className="mt-4 inline-flex w-full justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">
            Book a test drive
          </a>
        </div>
      </aside>
    </div>
  );
};

export default VehicleDetail;
