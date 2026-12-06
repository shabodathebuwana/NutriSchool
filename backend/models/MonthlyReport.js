
import mongoose from 'mongoose';

const monthlyReportSchema = new mongoose.Schema(
  {
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },

    year: {
      type: Number,
      required: true
    },

    grade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Grade',
      required: true
    },

    daysSchoolHeld: {
      type: Number,
      default: 0
    },

    totalBoys: {
      type: Number,
      default: 0
    },

    totalGirls: {
      type: Number,
      default: 0
    },

    totalMeals: {
      type: Number,
      default: 0
    },

    dailyRecords: [
      {
        date: Date,
        boysCount: Number,
        girlsCount: Number,
        totalMeals: Number,
        schoolDay: Boolean
      }
    ],

    dailyMenus: [
      {
        date: Date,
        mealType: String,
        rice: String,
        vegetables: [String],
        meatOrFishOrEgg: String,
        fruits: [String],
        alternativeFoodItems: [String],
        alternativeReason: String,
        supplierName: String
      }
    ],

    status: {
      type: String,
      enum: ['pending', 'approved'],
      default: 'pending'
    },

    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    reviewComment: {
      type: String,
      default: ''
    },

    sharedWithSuppliers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ]
  },
  { timestamps: true }
);

// One report per grade for each month and year
monthlyReportSchema.index(
  { month: 1, year: 1, grade: 1 },
  { unique: true }
);

const MonthlyReport = mongoose.model(
  'MonthlyReport',
  monthlyReportSchema
);

export default MonthlyReport;
