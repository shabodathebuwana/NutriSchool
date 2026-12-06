
import mongoose from 'mongoose';
import MealRecord from '../models/MealRecord.js';
import Grade from '../models/Grade.js';

export const createMealRecord = async (req, res) => {
  try {
    const {
      date,
      grade,
      boysCount,
      girlsCount,
      schoolDay = true
    } = req.body;

    if (!date || !grade || boysCount === undefined || girlsCount === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Date, grade, boys count and girls count are required.'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(grade)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid grade ID.'
      });
    }

    if (
      !Number.isInteger(boysCount) ||
      !Number.isInteger(girlsCount) ||
      boysCount < 0 ||
      girlsCount < 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Boys and girls counts must be non-negative whole numbers.'
      });
    }

    if (typeof schoolDay !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'School day must be true or false.'
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: 'Date must use YYYY-MM-DD format.'
      });
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date.'
      });
    }

    const gradeExists = await Grade.findOne({
      _id: grade,
      isActive: true
    });

    if (!gradeExists) {
      return res.status(404).json({
        success: false,
        message: 'Grade not found or inactive.'
      });
    }

    const mealRecord = await MealRecord.create({
      date: parsedDate,
      grade,
      boysCount: schoolDay ? boysCount : 0,
      girlsCount: schoolDay ? girlsCount : 0,
      totalMeals: schoolDay ? boysCount + girlsCount : 0,
      schoolDay,
      createdBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: 'Daily meal record saved successfully.',
      mealRecord
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A meal record already exists for this grade and date.'
      });
    }

    console.error('Create meal record error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to save daily meal record.'
    });
  }
};

export const getMealRecords = async (req, res) => {
  try {
    const { date, grade } = req.query;

    const filter = {};

    if (date) {
      filter.date = new Date(`${date}T00:00:00.000Z`);
    }

    if (grade) {
      if (!mongoose.Types.ObjectId.isValid(grade)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid grade ID.'
        });
      }

      filter.grade = grade;
    }

    const records = await MealRecord.find(filter)
      .populate('grade', 'gradeName')
      .populate('createdBy', 'name role')
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: records.length,
      mealRecords: records
    });

  } catch (error) {
    console.error('Get meal records error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve meal records.'
    });
  }
};
