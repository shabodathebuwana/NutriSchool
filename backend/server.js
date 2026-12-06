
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

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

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
    secure: false,
    sameSite: 'lax',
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


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `NutriSchool backend running on http://localhost:${PORT}`
    );
  });
};

startServer();



