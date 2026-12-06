
import mongoose from 'mongoose';

const mealRecordSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true
    },

    grade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Grade',
      required: true
    },

    boysCount: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger
    },

    girlsCount: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger
    },

    totalMeals: {
      type: Number,
      default: 0
    },

    schoolDay: {
      type: Boolean,
      default: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

// Only one daily count record per grade
mealRecordSchema.index(
  { date: 1, grade: 1 },
  { unique: true }
);

const MealRecord = mongoose.model('MealRecord', mealRecordSchema);

export default MealRecord;
