
import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },

    grade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Grade',
      required: true,
    },

    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    mealType: {
      type: String,
      enum: ['regular', 'alternative'],
      required: true,
    },

    rice: {
      type: String,
      trim: true,
      default: '',
    },

    vegetables: {
      type: [String],
      default: [],
    },

    meatOrFishOrEgg: {
      type: String,
      trim: true,
      default: '',
    },

    fruits: {
      type: [String],
      default: [],
    },

    alternativeFoodItems: {
      type: [String],
      default: [],
    },

    alternativeReason: {
      type: String,
      trim: true,
      default: '',
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

mealSchema.index({ date: 1, grade: 1 }, { unique: true });

const Meal = mongoose.model('Meal', mealSchema);

export default Meal;
