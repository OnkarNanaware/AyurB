import mongoose, { Document, Schema } from 'mongoose';

export interface IAssessment extends Document {
  patientId: mongoose.Types.ObjectId;
  responses: {
    questionId: string;
    answer: string;
    score: number;
  }[];
  doshaScores: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryDosha: string;
  recommendations: string[];
  createdAt: Date;
}

const AssessmentSchema = new Schema<IAssessment>({
  patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  responses: [{
    questionId: String,
    answer: String,
    score: Number
  }],
  doshaScores: {
    vata: { type: Number, required: true },
    pitta: { type: Number, required: true },
    kapha: { type: Number, required: true }
  },
  primaryDosha: { type: String, required: true },
  recommendations: [String]
}, {
  timestamps: true
});

export default mongoose.model<IAssessment>('Assessment', AssessmentSchema);