import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dietPlan: { type: mongoose.Schema.Types.ObjectId, ref: "DietPlan" },
  date: { type: Date, default: Date.now },
  mealPhotos: [
    {
      url: String,
      foodDetected: [String],
      nutrients: { calories: Number, protein: Number, carbs: Number, fat: Number },
      ayurvedicProperties: { rasa: String, hotCold: String, doshaSuitability: String }
    }
  ],
  feedback: String
}, { timestamps: true });

export default mongoose.model("Progress", progressSchema);
