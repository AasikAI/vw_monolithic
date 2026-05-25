import mongoose, { Schema, Document } from 'mongoose';

export interface IAdminLog extends Document {
  action: string;
  details: string;
  user: mongoose.Types.ObjectId;
  createdAt: Date;
}

const AdminLogSchema: Schema<IAdminLog> = new Schema(
  {
    action: { type: String, required: true },
    details: { type: String, trim: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model<IAdminLog>('AdminLog', AdminLogSchema);
