import mongoose from "mongoose";

const InterviewSchema = new mongoose.Schema({
  role: String,
  experience: String,
  questions: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Interview ||
  mongoose.model("Interview", InterviewSchema);