
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    grade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Grade',
      default: null
    },

    category: {
      type: String,
      enum: ['meal', 'menu', 'food_supply', 'nutrition', 'general'],
      default: 'general'
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },

    // Staff-only comments are private from parents and suppliers.
    // Supplier-visible comments are explicitly shared with suppliers.
    visibility: {
      type: String,
      enum: ['staff', 'supplier'],
      default: 'staff'
    }
  },
  { timestamps: true }
);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
