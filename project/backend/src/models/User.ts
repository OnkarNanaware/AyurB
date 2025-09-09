import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  userType: 'patient' | 'dietitian';
  profile: {
    age?: number;
    gender?: string;
    weight?: number;
    height?: number;
    medicalHistory?: string[];
    currentMedications?: string[];
  };
  doshaProfile?: {
    vata: number;
    pitta: number;
    kapha: number;
    primaryDosha: string;
    lastAssessment: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ['patient', 'dietitian'], required: true },
  profile: {
    age: Number,
    gender: String,
    weight: Number,
    height: Number,
    medicalHistory: [String],
    currentMedications: [String]
  },
  doshaProfile: {
    vata: { type: Number, default: 0 },
    pitta: { type: Number, default: 0 },
    kapha: { type: Number, default: 0 },
    primaryDosha: String,
    lastAssessment: Date
  }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);