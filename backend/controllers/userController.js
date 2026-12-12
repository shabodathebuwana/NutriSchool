
import User from '../models/User.js';

// Allowed roles for non-admin accounts
const allowedRoles = [
  'principal',
  'teacher',
  'nutrition_officer',
  'parent',
  'supplier',
];

// Admin creates a new user
export const createUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, password and role.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 8 characters.',
      });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'This email address is already registered.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      phone: phone || '',
      role,
    });

    return res.status(201).json({
      success: true,
      message: 'User created successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error('Create user error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to create user.',
    });
  }
};

// Admin views all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error('Get users error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve users.',
    });
  }
};

// Admin edits an existing user
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, role } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and role are required.',
      });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingEmail = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: id },
    });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'This email address is already registered.',
      });
    }

    const user = await User.findOneAndUpdate(
      { _id: id, role: { $ne: 'admin' } },
      {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || '',
        role,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found or cannot be edited.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User updated successfully.',
      user,
    });
  } catch (error) {
    console.error('Update user error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to update user.',
    });
  }
};

// Admin activates or deactivates a user
export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid account status.',
      });
    }

    const user = await User.findOneAndUpdate(
      { _id: id, role: { $ne: 'admin' } },
      { isActive },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found or cannot be changed.',
      });
    }

    return res.status(200).json({
      success: true,
      message: isActive
        ? 'User account activated successfully.'
        : 'User account deactivated successfully.',
      user,
    });
  } catch (error) {
    console.error('Update user status error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to update user status.',
    });
  }
};

// GET ACTIVE SUPPLIERS FOR MEAL MENU AND MONTHLY REPORT SHARING
export const getActiveSuppliers = async (req, res) => {
  try {
    const suppliers = await User.find({
      role: 'supplier',
      isActive: true,
    })
      .select('name role isActive')
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: suppliers.length,
      suppliers,
    });
  } catch (error) {
    console.error('Get suppliers error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve suppliers.',
    });
  }
};
