import mongoose from "mongoose";

const assessmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  age: Number,
  gender: String,
  weight: Number,
  medicalHistory: {
    conditions: [String],
    medications: [String],
    surgeries: [String]
  },
  diet: {
    meals: [String],
    cravings: [String],
    bowelMovements: String
  },
  lifestyle: {
    sleep: String,
    energy: String,
    stress: String
  },
  dosha: {
    vata: Number,
    pitta: Number,
    kapha: Number
  }
}, { timestamps: true });

export default mongoose.model("Assessment", assessmentSchema);
