import mongoose, { Document, Schema } from 'mongoose';

export interface IDietPlan extends Document {
  patientId: mongoose.Types.ObjectId;
  dietitianId?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  doshaType: string;
  meals: {
    breakfast: any[];
    lunch: any[];
    dinner: any[];
    snacks: any[];
  };
  restrictions: string[];
  duration: number;
  status: 'draft' | 'active' | 'completed';
  isApproved: boolean;
  createdAt: Date;
}

const DietPlanSchema = new Schema<IDietPlan>({
  patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  dietitianId: { type: Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  description: String,
  doshaType: { type: String, required: true },
  meals: {
    breakfast: [Schema.Types.Mixed],
    lunch: [Schema.Types.Mixed],
    dinner: [Schema.Types.Mixed],
    snacks: [Schema.Types.Mixed]
  },
  restrictions: [String],
  duration: { type: Number, default: 21 }, // days
  status: { type: String, enum: ['draft', 'active', 'completed'], default: 'draft' },
  isApproved: { type: Boolean, default: false }
}, {
  timestamps: true
});

export default mongoose.model<IDietPlan>('DietPlan', DietPlanSchema);