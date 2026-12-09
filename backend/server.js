
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session';
import MongoStore from 'connect-mongo';

import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import schoolRoutes from './routes/schoolRoutes.js';
import gradeRoutes from './routes/gradeRoutes.js';
import mealRoutes from './routes/mealRoutes.js';
import mealRecordRoutes from './routes/mealRecordRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import nutritionRoutes from './routes/nutritionRoutes.js';
import monthlyReportRoutes from './routes/monthlyReportRoutes.js';

dotenv.config();

const app = express();

const isProduction = process.env.NODE_ENV === 'production';

// Trust Vercel's proxy
app.set('trust proxy', 1);

// Allowed frontend addresses
const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean),
];

// CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json());

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('Database connection error:', error.message);

    return res.status(503).json({
      success: false,
      message: 'Database connection unavailable. Please try again.',
    });
  }
});

// Session configuration
app.use(session({
  name: 'nutrischool.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions',
    ttl: 24 * 60 * 60,
  }),

  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to NutriSchool Backend!');
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'NutriSchool backend is running successfully!',
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/school', schoolRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/meal-records', mealRecordRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/monthly-reports', monthlyReportRoutes);

// Export Express app for Vercel
export default app;

// Start local server during development only
if (!isProduction) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(
      `NutriSchool backend running on http://localhost:${PORT}`
    );
  });
}
