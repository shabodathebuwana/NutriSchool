
import School from '../models/School.js';

// SAVE OR UPDATE SCHOOL DETAILS
export const saveSchool = async (req, res) => {
  try {
    const { schoolName, address, telephone, email } = req.body;

    if (!schoolName || !address || !telephone || !email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all school details.',
      });
    }

    const school = await School.findOneAndUpdate(
      { settingsKey: 'main' },
      {
        schoolName: schoolName.trim(),
        address: address.trim(),
        telephone: telephone.trim(),
        email: email.toLowerCase().trim(),
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'School details saved successfully.',
      school,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to save school details.',
    });
  }
};

// GET SCHOOL DETAILS
export const getSchool = async (req, res) => {
  try {
    const school = await School.findOne({ settingsKey: 'main' });

    return res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve school details.',
    });
  }
};
