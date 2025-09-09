import mongoose from "mongoose";

const ragSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  query: String,
  response: String,
  confidence: Number,
  sourceData: [String]
}, { timestamps: true });

export default mongoose.model("RAG", ragSchema);
