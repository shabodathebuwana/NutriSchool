
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

const resetAdminPassword = async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('Admin email or password is missing in .env');
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error('Please use a password with at least 12 characters.');
    }

    await connectDB();

    const admin = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase().trim(),
      role: 'admin',
    });

    if (!admin) {
      throw new Error('Admin account was not found.');
    }

    // Update the existing Admin password
    admin.password = ADMIN_PASSWORD;

    // User Model automatically hashes the new password
    await admin.save();

    console.log('Admin password updated successfully!');
  } catch (error) {
    console.error('Password reset failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetAdminPassword();
