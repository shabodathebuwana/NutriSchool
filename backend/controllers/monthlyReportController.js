import PDFDocument from 'pdfkit';
import School from '../models/School.js';
import mongoose from 'mongoose';
import MonthlyReport from '../models/MonthlyReport.js';
import Meal from '../models/Meal.js';
import MealRecord from '../models/MealRecord.js';
import Grade from '../models/Grade.js';

// Generate monthly reports for all grades
export const generateMonthlyReports = async (req, res) => {
  try {
    const { month, year } = req.body;

    if (
      !Number.isInteger(Number(month)) ||
      !Number.isInteger(Number(year)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      Number(year) < 2020
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid month and year.'
      });
    }

    const reportMonth = Number(month);
    const reportYear = Number(year);

    const startDate = new Date(Date.UTC(reportYear, reportMonth - 1, 1));
    const endDate = new Date(Date.UTC(reportYear, reportMonth, 1));

    const grades = await Grade.find({ isActive: true });

    if (grades.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No active grades found.'
      });
    }

    const generatedReports = [];

    for (const grade of grades) {
      const records = await MealRecord.find({
        grade: grade._id,
        date: { $gte: startDate, $lt: endDate }
      }).sort({ date: 1 });

      const menus = await Meal.find({
        grade: grade._id,
        date: { $gte: startDate, $lt: endDate }
      })
        .populate('supplier', 'name')
        .sort({ date: 1 });

      const schoolDayRecords = records.filter(
        record => record.schoolDay === true
      );

      const totalBoys = schoolDayRecords.reduce(
        (sum, record) => sum + record.boysCount,
        0
      );

      const totalGirls = schoolDayRecords.reduce(
        (sum, record) => sum + record.girlsCount,
        0
      );

      const totalMeals = schoolDayRecords.reduce(
        (sum, record) => sum + record.totalMeals,
        0
      );

      const dailyRecords = records.map(record => ({
        date: record.date,
        boysCount: record.boysCount,
        girlsCount: record.girlsCount,
        totalMeals: record.totalMeals,
        schoolDay: record.schoolDay
      }));

      const dailyMenus = menus.map(menu => ({
        date: menu.date,
        mealType: menu.mealType,
        rice: menu.rice,
        vegetables: menu.vegetables,
        meatOrFishOrEgg: menu.meatOrFishOrEgg,
        fruits: menu.fruits,
        alternativeFoodItems: menu.alternativeFoodItems,
        alternativeReason: menu.alternativeReason,
        supplierName: menu.supplier?.name || ''
      }));

      const report = await MonthlyReport.findOneAndUpdate(
        {
          month: reportMonth,
          year: reportYear,
          grade: grade._id
        },
        {
          $set: {
            daysSchoolHeld: schoolDayRecords.length,
            totalBoys,
            totalGirls,
            totalMeals,
            dailyRecords,
            dailyMenus,
            status: 'pending',
            generatedBy: req.user._id,
            reviewedBy: null,
            reviewComment: ''
          }
        },
        {
          new: true,
          upsert: true,
          runValidators: true
        }
      );

      generatedReports.push(report);
    }

    return res.status(201).json({
      success: true,
      message: 'Monthly reports generated successfully.',
      count: generatedReports.length,
      reports: generatedReports
    });

  } catch (error) {
    console.error('Generate monthly reports error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to generate monthly reports.',
      error: error.message
    });
  }
};


// Get monthly reports
export const getMonthlyReports = async (req, res) => {
  try {
    const filter = {};

    if (req.query.month) {
      filter.month = Number(req.query.month);
    }

    if (req.query.year) {
      filter.year = Number(req.query.year);
    }

    if (req.query.grade) {
      if (!mongoose.Types.ObjectId.isValid(req.query.grade)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid grade ID.'
        });
      }

      filter.grade = req.query.grade;
    }

    // Suppliers can only see reports shared with them
    if (req.user.role === 'supplier') {
      filter.sharedWithSuppliers = req.user._id;
    }

    const reports = await MonthlyReport.find(filter)
      .populate('grade', 'gradeName')
      .populate('generatedBy', 'name role')
      .populate('reviewedBy', 'name role')
      .sort({ year: -1, month: -1 });

    return res.status(200).json({
      success: true,
      count: reports.length,
      reports
    });

  } catch (error) {
    console.error('Get monthly reports error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve monthly reports.'
    });
  }
};


export const approveMonthlyReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { reviewComment } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid report ID.'
      });
    }

    if (
      reviewComment !== undefined &&
      (typeof reviewComment !== 'string' || reviewComment.length > 1000)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Review comment must be a string of up to 1000 characters.'
      });
    }

    const report = await MonthlyReport.findById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Monthly report not found.'
      });
    }

    report.status = 'approved';
    report.reviewedBy = req.user._id;
    report.reviewComment = reviewComment?.trim() || '';

    await report.save();

    return res.status(200).json({
      success: true,
      message: 'Monthly report approved successfully.',
      report
    });

  } catch (error) {
    console.error('Approve monthly report error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to approve monthly report.'
    });
  }
};


export const downloadMonthlyReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid report ID.'
      });
    }

    const report = await MonthlyReport.findById(id)
      .populate('grade', 'gradeName')
      .populate('generatedBy', 'name')
      .populate('reviewedBy', 'name');

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Monthly report not found.'
      });
    }

    // Suppliers can download only reports shared with them
    if (
      req.user.role === 'supplier' &&
      !report.sharedWithSuppliers.some(
        supplierId => supplierId.equals(req.user._id)
      )
    ) {
      return res.status(403).json({
        success: false,
        message: 'This report has not been shared with you.'
      });
    }

    const school = await School.findOne({ settingsKey: 'main' });

    const monthNames = [
      'January', 'February', 'March', 'April',
      'May', 'June', 'July', 'August',
      'September', 'October', 'November', 'December'
    ];

    const monthName = monthNames[report.month - 1];

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=NutriSchool-${report.grade.gradeName}-${monthName}-${report.year}.pdf`
    );

    const doc = new PDFDocument({
      size: 'A4',
      margin: 50
    });

    doc.pipe(res);

    // School information
    doc.fontSize(20).text(
      school?.schoolName || 'NutriSchool',
      { align: 'center' }
    );

    doc.fontSize(10).text(
      school?.address || '',
      { align: 'center' }
    );

    doc.text(
      `Telephone: ${school?.telephone || ''}`,
      { align: 'center' }
    );

    doc.moveDown();

    doc.fontSize(16).text('MONTHLY MEAL REPORT', {
      align: 'center'
    });

    doc.moveDown();

    doc.fontSize(12);
    doc.text(`Month: ${monthName} ${report.year}`);
    doc.text(`Grade: ${report.grade.gradeName}`);
    doc.text(`Days School Held: ${report.daysSchoolHeld}`);
    doc.moveDown();

    // Monthly totals
    doc.fontSize(14).text('Monthly Summary');
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(`Total Boys: ${report.totalBoys}`);
    doc.text(`Total Girls: ${report.totalGirls}`);
    doc.text(`Total Meals: ${report.totalMeals}`);

    doc.moveDown();

    // Daily records
    doc.fontSize(14).text('Daily Meal Records');
    doc.moveDown(0.5);

    report.dailyRecords.forEach(record => {
      if (doc.y > 720) {
        doc.addPage();
      }

      const date = new Date(record.date).toLocaleDateString('en-GB', {
        timeZone: 'UTC'
      });

      doc.fontSize(10).text(
        `${date} | Boys: ${record.boysCount} | Girls: ${record.girlsCount} | Total: ${record.totalMeals} | School Day: ${record.schoolDay ? 'Yes' : 'No'}`
      );
    });

    doc.moveDown();

    // Daily menus
    doc.fontSize(14).text('Daily Meal Menus');
    doc.moveDown(0.5);

    report.dailyMenus.forEach(menu => {
      if (doc.y > 680) {
        doc.addPage();
      }

      const date = new Date(menu.date).toLocaleDateString('en-GB', {
        timeZone: 'UTC'
      });

      doc.fontSize(11).text(`Date: ${date}`);
      doc.fontSize(10).text(`Rice: ${menu.rice || 'N/A'}`);
      doc.text(`Vegetables: ${menu.vegetables.join(', ') || 'N/A'}`);
      doc.text(`Meat/Fish/Egg: ${menu.meatOrFishOrEgg || 'N/A'}`);
      doc.text(`Fruits: ${menu.fruits.join(', ') || 'N/A'}`);

      if (menu.mealType === 'alternative') {
        doc.text(
          `Alternative Food: ${menu.alternativeFoodItems.join(', ')}`
        );
        doc.text(`Reason: ${menu.alternativeReason || 'N/A'}`);
      }

      doc.text(`Supplier: ${menu.supplierName || 'N/A'}`);
      doc.moveDown();
    });

    // Principal review
    if (doc.y > 680) {
      doc.addPage();
    }

    doc.fontSize(14).text('Principal Review');
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(`Status: ${report.status.toUpperCase()}`);
    doc.text(`Reviewed By: ${report.reviewedBy?.name || 'Not reviewed'}`);
    doc.text(`Review Comment: ${report.reviewComment || 'No comments'}`);

    doc.moveDown();

    doc.fontSize(9).text(
      `Generated by: ${report.generatedBy?.name || 'N/A'}`
    );

    doc.text(`Generated on: ${new Date(report.createdAt).toLocaleDateString()}`);

    doc.end();

  } catch (error) {
    console.error('Download monthly report error:', error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: 'Failed to download monthly report.'
      });
    }

    res.end();
  }
};



export const shareMonthlyReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { supplierId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid report ID.'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(supplierId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid supplier ID.'
      });
    }

    const report = await MonthlyReport.findById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Monthly report not found.'
      });
    }

    if (report.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Only approved reports can be shared.'
      });
    }

    const User = (await import('../models/User.js')).default;

    const supplier = await User.findOne({
      _id: supplierId,
      role: 'supplier',
      isActive: true
    });

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: 'Active supplier not found.'
      });
    }

    const alreadyShared = report.sharedWithSuppliers.some(
      id => id.toString() === supplierId
    );

    if (alreadyShared) {
      return res.status(400).json({
        success: false,
        message: 'This report has already been shared with this supplier.'
      });
    }

    report.sharedWithSuppliers.push(supplierId);

    await report.save();

    return res.status(200).json({
      success: true,
      message: 'Monthly report shared with supplier successfully.',
      report
    });

  } catch (error) {
    console.error('Share monthly report error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to share monthly report.'
    });
  }
};
