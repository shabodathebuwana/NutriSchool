
import mongoose from 'mongoose';

const nutritionRecommendationSchema = new mongoose.Schema(
  {
    grade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Grade',
      required: true
    },

    type: {
      type: String,
      enum: ['recommendation', 'recommended_menu'],
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    foodItems: {
      type: [String],
      default: []
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const NutritionRecommendation = mongoose.model(
  'NutritionRecommendation',
  nutritionRecommendationSchema
);

export default NutritionRecommendation;
