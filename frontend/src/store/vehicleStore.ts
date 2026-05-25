import { create } from 'zustand';

export interface Vehicle {
  _id: string;
  name: string;
  model: string;
  year: number;
  type: string;
  price: number;
  engine: string;
  fuel: string;
  transmission: string;
  horsepower: number;
  torque: number;
  acceleration: number;
  topSpeed: number;
  fuelEfficiency: number;
  seating: number;
  description: string;
  features: string[];
  images: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
}

export interface VehicleState {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  filters: {
    type?: string;
    fuel?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  };
  setVehicles: (vehicles: Vehicle[]) => void;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
  setFilters: (filters: Partial<VehicleState['filters']>) => void;
  clearFilters: () => void;
}

export const useVehicleStore = create<VehicleState>((set) => ({
  vehicles: [],
  selectedVehicle: null,
  filters: {},

  setVehicles: (vehicles) => set({ vehicles }),
  setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters },
  })),
  clearFilters: () => set({ filters: {} }),
}));
