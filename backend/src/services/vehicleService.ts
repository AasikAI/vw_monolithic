import Vehicle, { IVehicle } from '../models/Vehicle';
import mongoose from 'mongoose';

interface VehicleQuery {
  keyword?: string;
  category?: string;
  type?: string;
  sortBy?: string;
  page?: number;
  limit?: number;
}

export const listVehicles = async (query: VehicleQuery) => {
  const page = query.page && query.page > 0 ? query.page : 1;
  const limit = query.limit && query.limit > 0 ? query.limit : 12;
  const filter: any = { available: true };

  if (query.keyword) {
    filter.$text = { $search: query.keyword };
  }
  if (query.type) {
    filter.type = query.type;
  }
  if (query.category) {
    filter.category = query.category;
  }

  const sortOptions: any = {};
  if (query.sortBy === 'price-low') sortOptions.price = 1;
  if (query.sortBy === 'price-high') sortOptions.price = -1;
  if (query.sortBy === 'newest') sortOptions.createdAt = -1;

  const skip = (page - 1) * limit;
  const total = await Vehicle.countDocuments(filter);
  const vehicles = await Vehicle.find(filter).sort(sortOptions).skip(skip).limit(limit);
  return { vehicles, total, page, pages: Math.ceil(total / limit) };
};

export const getVehicleById = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid vehicle id');
  }
  const vehicle = await Vehicle.findById(id);
  if (!vehicle) {
    throw new Error('Vehicle not found');
  }
  return vehicle;
};

export const createVehicle = async (data: Partial<IVehicle>) => {
  return await Vehicle.create(data);
};

export const updateVehicle = async (id: string, data: Partial<IVehicle>) => {
  const vehicle = await Vehicle.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!vehicle) {
    throw new Error('Vehicle not found');
  }
  return vehicle;
};

export const deleteVehicle = async (id: string) => {
  await Vehicle.findByIdAndDelete(id);
};
