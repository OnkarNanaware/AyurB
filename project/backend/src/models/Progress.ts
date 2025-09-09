import mongoose, { Document, Schema } from 'mongoose';

export interface IProgress extends Document {
  patientId: mongoose.Types.ObjectId;
  dietPlanId: mongoose.Types.ObjectId;
  date: Date;
  mealPhotos: {
    breakfast?: string;
    lunch?: string;
    dinner?: string;
    snacks?: string;
  };
  symptoms: string[];
  energyLevel: number;
  digestiveHealth: number;
  notes: string;
  mlAnalysis?: {
    foodItems: string[];
    nutrients: any;
    doshaCompliance: number;
  };
}

const ProgressSchema = new Schema<IProgress>({
  patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  dietPlanId: { type: Schema.Types.ObjectId, ref: 'DietPlan', required: true },
  date: { type: Date, required: true },
  mealPhotos: {
    breakfast: String,
    lunch: String,
    dinner: String,
    snacks: String
  },
  symptoms: [String],
  energyLevel: { type: Number, min: 1, max: 10 },
  digestiveHealth: { type: Number, min: 1, max: 10 },
  notes: String,
  mlAnalysis: {
    foodItems: [String],
    nutrients: Schema.Types.Mixed,
    doshaCompliance: Number
  }
}, {
  timestamps: true
});

export default mongoose.model<IProgress>('Progress', ProgressSchema);