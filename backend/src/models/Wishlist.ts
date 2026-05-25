import mongoose, { Document, Schema } from 'mongoose';

export interface IWishlist extends Document {
  userId: mongoose.Types.ObjectId;
  vehicleId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const wishlistSchema = new Schema<IWishlist>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  },
  { timestamps: true }
);

wishlistSchema.index({ userId: 1 });
wishlistSchema.index({ userId: 1, vehicleId: 1 }, { unique: true });

export default mongoose.model<IWishlist>('Wishlist', wishlistSchema);
