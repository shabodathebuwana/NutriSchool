
import mongoose from 'mongoose';
import Comment from '../models/Comment.js';

const staffRoles = [
  'admin',
  'principal',
  'teacher',
  'nutrition_officer'
];

export const createComment = async (req, res) => {
  try {
    const {
      grade,
      category = 'general',
      message,
      visibility = 'staff'
    } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Comment message is required.'
      });
    }

    if (message.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: 'Comment cannot exceed 1000 characters.'
      });
    }

    const allowedCategories = [
      'meal',
      'menu',
      'food_supply',
      'nutrition',
      'general'
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid comment category.'
      });
    }

    if (grade && !mongoose.Types.ObjectId.isValid(grade)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid grade ID.'
      });
    }

    if (visibility !== 'staff' && visibility !== 'supplier') {
      return res.status(400).json({
        success: false,
        message: 'Invalid comment visibility.'
      });
    }

    // Only staff members can share comments with suppliers.
    if (
      visibility === 'supplier' &&
      !staffRoles.includes(req.user.role)
    ) {
      return res.status(403).json({
        success: false,
        message: 'You cannot share comments with suppliers.'
      });
    }

    const comment = await Comment.create({
      author: req.user._id,
      grade: grade || null,
      category,
      message: message.trim(),
      visibility
    });

    return res.status(201).json({
      success: true,
      message: 'Comment submitted successfully.',
      comment
    });

  } catch (error) {
    console.error('Create comment error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to submit comment.'
    });
  }
};

export const getComments = async (req, res) => {
  try {
    const filter = {};

    // Parents can only see their own comments.
    if (req.user.role === 'parent') {
      filter.author = req.user._id;
    }

    // Suppliers can see their own comments and comments
    // that staff members explicitly shared with suppliers.
    else if (req.user.role === 'supplier') {
      filter.$or = [
        { author: req.user._id },
        { visibility: 'supplier' }
      ];
    }

    // Admin, principal, teacher and nutrition officer
    // can view all comments.
    const comments = await Comment.find(filter)
      .populate('author', 'name role')
      .populate('grade', 'gradeName')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: comments.length,
      comments
    });

  } catch (error) {
    console.error('Get comments error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve comments.'
    });
  }
};
