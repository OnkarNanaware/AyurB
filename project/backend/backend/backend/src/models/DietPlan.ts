import mongoose from "mongoose";

const dietPlanSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dietitian: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  plan: [
    {
      day: Number,
      meals: [
        {
          name: String,
          ingredients: [String],
          calories: Number,
          macros: { protein: Number, carbs: Number, fat: Number },
          ayurvedicProperties: { rasa: String, hotCold: String, digestibility: String }
        }
      ]
    }
  ],
  approved: { type: Boolean, default: false },
  notes: String
}, { timestamps: true });

export default mongoose.model("DietPlan", dietPlanSchema);
