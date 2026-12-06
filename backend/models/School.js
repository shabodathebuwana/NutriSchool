
import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema(
  {
    schoolName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    telephone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    settingsKey: {
      type: String,
      default: 'main',
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const School = mongoose.model('School', schoolSchema);

export default School;
