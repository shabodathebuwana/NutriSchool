
import mongoose from 'mongoose';

const gradeSchema = new mongoose.Schema(
  {
    gradeName: {
      type: String,
      required: true,
      unique: true,
      enum: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Grade = mongoose.model('Grade', gradeSchema);

export default Grade;
