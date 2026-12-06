
import Grade from '../models/Grade.js';

// CREATE GRADES 1-5
export const createGrades = async (req, res) => {
  try {
    const gradeNames = [
      'Grade 1',
      'Grade 2',
      'Grade 3',
      'Grade 4',
      'Grade 5',
    ];

    const grades = await Promise.all(
      gradeNames.map((gradeName) =>
        Grade.findOneAndUpdate(
          { gradeName },
          { gradeName, isActive: true },
          {
            new: true,
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true,
          }
        )
      )
    );

    return res.status(200).json({
      success: true,
      message: 'Grades created successfully.',
      grades,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to create grades.',
    });
  }
};

// GET ALL GRADES
export const getGrades = async (req, res) => {
  try {
    const grades = await Grade.find()
      .sort({ gradeName: 1 });

    return res.status(200).json({
      success: true,
      count: grades.length,
      grades,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve grades.',
    });
  }
};

