import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
  name: string;
  type: string;
  category: string;
  price: number;
  images: string[];
  shortDescription: string;
  features: string[];
  specs: Record<string, string>;
  performance: Record<string, string>;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema: Schema<IVehicle> = new Schema(
  {
    name: { type: String, required: true, index: true },
    type: { type: String, required: true, enum: ['SUV', 'Sedan', 'Hatchback', 'Electric', 'Performance'] },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    images: [{ type: String, required: true }],
    shortDescription: { type: String, required: true },
    features: [{ type: String, required: true }],
    specs: { type: Map, of: String, default: {} },
    performance: { type: Map, of: String, default: {} },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

VehicleSchema.index({ name: 'text', shortDescription: 'text', category: 'text' });

export default mongoose.model<IVehicle>('Vehicle', VehicleSchema);
