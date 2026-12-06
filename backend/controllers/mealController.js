
import mongoose from 'mongoose';
import Meal from '../models/Meal.js';
import Grade from '../models/Grade.js';
import User from '../models/User.js';

// CREATE DAILY MEAL
// Only teachers should access this function.
export const createMeal = async (req, res) => {
  try {
    const {
      date,
      grade,
      supplier,
      mealType,
      rice,
      vegetables,
      meatOrFishOrEgg,
      fruits,
      alternativeFoodItems,
      alternativeReason,
    } = req.body;

    if (req.user.role !== 'teacher') {
      return res.status(403).json({
        success: false,
        message: 'Only teachers can create daily meal menus.',
      });
    }

    if (!date || !grade || !supplier || !mealType) {
      return res.status(400).json({
        success: false,
        message: 'Date, grade, supplier and meal type are required.',
      });
    }

    if (
      !mongoose.isValidObjectId(grade) ||
      !mongoose.isValidObjectId(supplier)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid grade or supplier ID.',
      });
    }

    const selectedGrade = await Grade.findById(grade);

    if (!selectedGrade || !selectedGrade.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Selected grade is unavailable.',
      });
    }

    const selectedSupplier = await User.findOne({
      _id: supplier,
      role: 'supplier',
      isActive: true,
    });

    if (!selectedSupplier) {
      return res.status(400).json({
        success: false,
        message: 'Please select an active supplier.',
      });
    }

    if (!['regular', 'alternative'].includes(mealType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid meal type.',
      });
    }

    if (mealType === 'regular') {
      if (
        typeof rice !== 'string' ||
        !rice.trim() ||
        typeof meatOrFishOrEgg !== 'string' ||
        !meatOrFishOrEgg.trim() ||
        !Array.isArray(vegetables) ||
        !Array.isArray(fruits) ||
        vegetables.length === 0 ||
        fruits.length === 0 ||
        vegetables.some(item => typeof item !== 'string' || !item.trim()) ||
        fruits.some(item => typeof item !== 'string' || !item.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: 'Enter rice, vegetables, meat/fish/egg and fruits.',
        });
      }
    }

    if (mealType === 'alternative') {
      if (
        !Array.isArray(alternativeFoodItems) ||
        alternativeFoodItems.length === 0 ||
        alternativeFoodItems.some(
          item => typeof item !== 'string' || !item.trim()
        ) ||
        typeof alternativeReason !== 'string' ||
        !alternativeReason.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: 'Alternative food items and reason are required.',
        });
      }
    }

    // Validate date and store it at UTC midnight.
    if (
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Use date format YYYY-MM-DD.',
      });
    }

    const mealDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(mealDate.getTime()) ||
      mealDate.toISOString().slice(0, 10) !== date
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid date.',
      });
    }

    const meal = await Meal.create({
      date: mealDate,
      grade,
      supplier,
      mealType,
      rice: mealType === 'regular' ? rice.trim() : '',
      vegetables: mealType === 'regular'
        ? vegetables.map(item => item.trim())
        : [],
      meatOrFishOrEgg:
        mealType === 'regular' ? meatOrFishOrEgg.trim() : '',
      fruits: mealType === 'regular'
        ? fruits.map(item => item.trim())
        : [],
      alternativeFoodItems: mealType === 'alternative'
        ? alternativeFoodItems.map(item => item.trim())
        : [],
      alternativeReason:
        mealType === 'alternative' ? alternativeReason.trim() : '',
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Daily meal saved successfully.',
      meal,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A meal has already been recorded for this grade and date.',
      });
    }

    console.error('Create meal error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to save daily meal.',
    });
  }
};


// GET DAILY MEALS
export const getMeals = async (req, res) => {
  try {
    const { date, grade } = req.query;

    const filter = {};

    // Suppliers can only view their own supply records.
    if (req.user.role === 'supplier') {
      filter.supplier = req.user._id;
    }

    if (date) {
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date. Use YYYY-MM-DD.',
        });
      }

      const start = new Date(`${date}T00:00:00.000Z`);

      if (
        Number.isNaN(start.getTime()) ||
        start.toISOString().slice(0, 10) !== date
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date.',
        });
      }

      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);

      filter.date = { $gte: start, $lt: end };
    }

    if (grade) {
      if (!mongoose.isValidObjectId(grade)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid grade ID.',
        });
      }

      filter.grade = grade;
    }

    const meals = await Meal.find(filter)
      .populate('grade', 'gradeName')
      .populate('supplier', 'name email')
      .populate('createdBy', 'name role')
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: meals.length,
      meals,
    });

  } catch (error) {
    console.error('Get meals error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve meal records.',
    });
  }
};

