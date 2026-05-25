import Vehicle, { IVehicle } from '../models/Vehicle.js';
import { HttpError } from '../middlewares/errorHandler.js';

export interface VehicleFilter {
  type?: string;
  fuelType?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
}

export const vehicleService = {
  async getAllVehicles(filters: VehicleFilter) {
    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (filters.type) {
      query.type = filters.type;
    }

    if (filters.fuelType) {
      query.fuel = filters.fuelType;
    }

    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice) query.price.$gte = filters.minPrice;
      if (filters.maxPrice) query.price.$lte = filters.maxPrice;
    }

    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    const sortOption: any = {};
    switch (filters.sortBy) {
      case 'price_low':
        sortOption.price = 1;
        break;
      case 'price_high':
        sortOption.price = -1;
        break;
      case 'newest':
        sortOption.createdAt = -1;
        break;
      default:
        sortOption.rating = -1;
    }

    const [vehicles, total] = await Promise.all([
      Vehicle.find(query).sort(sortOption).skip(skip).limit(limit),
      Vehicle.countDocuments(query),
    ]);

    return {
      vehicles,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        total: total,
      },
    };
  },

  async getVehicleById(id: string): Promise<IVehicle> {
    const vehicle = await Vehicle.findById(id);
    if (!vehicle) {
      throw new HttpError('Vehicle not found', 404);
    }
    return vehicle;
  },

  async createVehicle(data: Partial<IVehicle>): Promise<IVehicle> {
    const vehicle = new Vehicle(data);
    await vehicle.save();
    return vehicle;
  },

  async updateVehicle(id: string, data: Partial<IVehicle>): Promise<IVehicle> {
    const vehicle = await Vehicle.findByIdAndUpdate(id, data, { new: true });
    if (!vehicle) {
      throw new HttpError('Vehicle not found', 404);
    }
    return vehicle;
  },

  async deleteVehicle(id: string): Promise<void> {
    const vehicle = await Vehicle.findByIdAndDelete(id);
    if (!vehicle) {
      throw new HttpError('Vehicle not found', 404);
    }
  },

  async searchVehicles(query: string) {
    return Vehicle.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });
  },

  async getRelatedVehicles(vehicleId: string, limit: number = 4) {
    const vehicle = await this.getVehicleById(vehicleId);
    return Vehicle.find(
      {
        _id: { $ne: vehicleId },
        type: vehicle.type,
      }
    ).limit(limit);
  },
};
