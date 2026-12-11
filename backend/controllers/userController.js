
import User from '../models/User.js';

// Admin creates a new user
export const createUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    const allowedRoles = [
      'principal',
      'teacher',
      'nutrition_officer',
      'parent',
      'supplier',
    ];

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
        message: 'Invalid role. Admin accounts cannot be created here.',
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
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This email address is already registered.',
      });
    }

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
