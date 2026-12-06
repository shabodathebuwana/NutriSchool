
import mongoose from 'mongoose';
import NutritionRecommendation from '../models/NutritionRecommendation.js';
import Grade from '../models/Grade.js';

// Create nutrition recommendation or recommended menu
export const createNutritionRecommendation = async (req, res) => {
  try {
    const {
      grade,
      type,
      title,
      description,
      foodItems = []
    } = req.body;

    if (!grade || !type || !title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Grade, type, title and description are required.'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(grade)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid grade ID.'
      });
    }

    if (!['recommendation', 'recommended_menu'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid nutrition record type.'
      });
    }

    if (
      typeof title !== 'string' ||
      typeof description !== 'string' ||
      !title.trim() ||
      !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Title and description must be valid text.'
      });
    }

    if (
      !Array.isArray(foodItems) ||
      foodItems.some(item => typeof item !== 'string' || !item.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Food items must be a list of valid text values.'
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

    const record = await NutritionRecommendation.create({
      grade,
      type,
      title: title.trim(),
      description: description.trim(),
      foodItems: foodItems.map(item => item.trim()),
      createdBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: 'Nutrition information saved successfully.',
      record
    });

  } catch (error) {
    console.error('Create nutrition record error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to save nutrition information.'
    });
  }
};

// View nutrition recommendations and recommended menus
export const getNutritionRecommendations = async (req, res) => {
  try {
    const filter = { isActive: true };

    if (req.query.grade) {
      if (!mongoose.Types.ObjectId.isValid(req.query.grade)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid grade ID.'
        });
      }

      filter.grade = req.query.grade;
    }

    if (req.query.type) {
      if (!['recommendation', 'recommended_menu'].includes(req.query.type)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid nutrition record type.'
        });
      }

      filter.type = req.query.type;
    }

    const records = await NutritionRecommendation.find(filter)
      .populate('grade', 'gradeName')
      .populate('createdBy', 'name role')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: records.length,
      recommendations: records
    });

  } catch (error) {
    console.error('Get nutrition records error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve nutrition information.'
    });
  }
};
