import mongoose, { Document, Schema } from 'mongoose';

export interface IVehicle extends Document {
  name: string;
  model: string;
  year: number;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Electric' | 'Performance';
  price: number;
  engine: string;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Manual' | 'Automatic';
  horsepower: number;
  torque: number;
  acceleration: number;
  topSpeed: number;
  fuelEfficiency: number;
  seating: number;
  description: string;
  features: string[];
  images: string[];
  specifications: Record<string, any>;
  rating: number;
  reviews: number;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const vehicleSchema = new Schema<IVehicle>(
  {
    name: { type: String, required: true, trim: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    type: { type: String, enum: ['SUV', 'Sedan', 'Hatchback', 'Electric', 'Performance'], required: true },
    price: { type: Number, required: true },
    engine: { type: String, required: true },
    fuel: { type: String, enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'], required: true },
    transmission: { type: String, enum: ['Manual', 'Automatic'], required: true },
    horsepower: { type: Number, required: true },
    torque: { type: Number, required: true },
    acceleration: { type: Number, required: true },
    topSpeed: { type: Number, required: true },
    fuelEfficiency: { type: Number, required: true },
    seating: { type: Number, required: true, default: 5 },
    description: { type: String, required: true },
    features: { type: [String], default: [] },
    images: { type: [String], default: [] },
    specifications: { type: Schema.Types.Mixed, default: {} },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

vehicleSchema.index({ type: 1, price: 1 });
vehicleSchema.index({ name: 'text', model: 'text', description: 'text' });

export default mongoose.model<IVehicle>('Vehicle', vehicleSchema);
