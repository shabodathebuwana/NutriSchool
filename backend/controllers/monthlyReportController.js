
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


// Approve monthly report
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


// Download monthly report as a table-based PDF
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

    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: 35,
        bottom: 40,
        left: 50,
        right: 50
      },
      bufferPages: true
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=NutriSchool-${report.grade.gradeName}-${monthName}-${report.year}.pdf`
    );

    doc.pipe(res);

    const margin = 50;
    const pageWidth = doc.page.width;
    const tableWidth = pageWidth - margin * 2;
    const bottomLimit = doc.page.height - 55;

    const green = '#176B45';
    const borderColor = '#B8CDBF';

    const formatDate = (date) =>
      new Date(date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      });

    // Section heading
    const drawHeading = (heading) => {
      if (doc.y + 35 > bottomLimit) {
        doc.addPage();
      }

      doc.moveDown(0.35);

      doc.font('Helvetica-Bold')
        .fontSize(12)
        .fillColor(green)
        .text(heading, margin, doc.y, {
          width: tableWidth,
          align: 'left'
        });

      doc.moveDown(0.25);
    };

    // Table drawing helper
    const drawTable = (headers, rows, widths) => {
      const padding = 4;
      const headerHeight = 24;

      const drawHeader = () => {
        const y = doc.y;
        let x = margin;

        headers.forEach((header, index) => {
          doc.save();

          doc.rect(x, y, widths[index], headerHeight)
            .fillAndStroke(green, borderColor);

          doc.restore();

          doc.font('Helvetica-Bold')
            .fontSize(8)
            .fillColor('#FFFFFF')
            .text(String(header), x + padding, y + 7, {
              width: widths[index] - padding * 2
            });

          x += widths[index];
        });

        doc.y = y + headerHeight;
      };

      if (doc.y + headerHeight > bottomLimit) {
        doc.addPage();
      }

      drawHeader();

      rows.forEach((row, rowIndex) => {
        const cellHeights = row.map((cell, index) => {
          doc.font('Helvetica').fontSize(8);

          return doc.heightOfString(String(cell ?? 'N/A'), {
            width: widths[index] - padding * 2
          });
        });

        const rowHeight = Math.max(
          24,
          ...cellHeights.map(height => height + padding * 2)
        );

        if (doc.y + rowHeight > bottomLimit) {
          doc.addPage();
          drawHeader();
        }

        const y = doc.y;
        let x = margin;

        row.forEach((cell, index) => {
          const background =
            rowIndex % 2 === 0 ? '#FFFFFF' : '#F3F7F4';

          doc.save();

          doc.rect(x, y, widths[index], rowHeight)
            .fillAndStroke(background, borderColor);

          doc.restore();

          doc.font('Helvetica')
            .fontSize(8)
            .fillColor('#222222')
            .text(String(cell ?? 'N/A'), x + padding, y + padding, {
              width: widths[index] - padding * 2
            });

          x += widths[index];
        });

        doc.y = y + rowHeight;
      });

      doc.moveDown(0.25);
    };

    // School information
    doc.font('Helvetica-Bold')
      .fontSize(18)
      .fillColor(green)
      .text(school?.schoolName || 'NutriSchool', {
        align: 'center'
      });

    doc.moveDown(0.2);

    doc.font('Helvetica')
      .fontSize(9)
      .fillColor('#444444')
      .text(school?.address || '', {
        align: 'center'
      });

    doc.text(`Telephone: ${school?.telephone || 'N/A'}`, {
      align: 'center'
    });

    doc.moveDown(0.5);

    doc.strokeColor(green)
      .lineWidth(2)
      .moveTo(margin, doc.y)
      .lineTo(pageWidth - margin, doc.y)
      .stroke();

    doc.moveDown(0.6);

    // Report title
    doc.font('Helvetica-Bold')
      .fontSize(16)
      .fillColor(green)
      .text('MONTHLY MEAL REPORT', {
        align: 'center'
      });

    doc.moveDown(0.5);

    doc.font('Helvetica')
      .fontSize(9)
      .fillColor('#222222');

    doc.text(`Report Month: ${monthName} ${report.year}`);
    doc.text(`Grade: ${report.grade.gradeName}`);

    // Monthly summary
    drawHeading('Monthly Summary');

    drawTable(
      ['Description', 'Total', 'Description', 'Total'],
      [
        [
          'Days School Held',
          report.daysSchoolHeld,
          'Total Boys',
          report.totalBoys
        ],
        [
          'Total Girls',
          report.totalGirls,
          'Total Meals',
          report.totalMeals
        ]
      ],
      [130, 117, 130, 118]
    );

    // Daily meal records
    drawHeading('Daily Meal Records');

    const recordRows = (report.dailyRecords || []).map(record => [
      formatDate(record.date),
      record.boysCount,
      record.girlsCount,
      record.totalMeals,
      record.schoolDay ? 'Yes' : 'No'
    ]);

    drawTable(
      ['Date', 'Boys', 'Girls', 'Total Meals', 'School Day'],
      recordRows.length
        ? recordRows
        : [['No records', '-', '-', '-', '-']],
      [115, 85, 85, 105, 105]
    );

    // Daily meal menus
    drawHeading('Daily Meal Menus');

    const menuRows = (report.dailyMenus || []).map(menu => {
      const vegetables = Array.isArray(menu.vegetables)
        ? menu.vegetables.join(', ')
        : 'N/A';

      const fruits = Array.isArray(menu.fruits)
        ? menu.fruits.join(', ')
        : 'N/A';

      const alternativeFoods = Array.isArray(menu.alternativeFoodItems)
        ? menu.alternativeFoodItems.join(', ')
        : 'N/A';

      let mealDetails =
        `Rice: ${menu.rice || 'N/A'}\n` +
        `Vegetables: ${vegetables}\n` +
        `Meat/Fish/Egg: ${menu.meatOrFishOrEgg || 'N/A'}`;

      if (menu.mealType === 'alternative') {
        mealDetails +=
          `\nAlternative Food: ${alternativeFoods}` +
          `\nReason: ${menu.alternativeReason || 'N/A'}`;
      }

      return [
        formatDate(menu.date),
        mealDetails,
        fruits,
        menu.supplierName || 'N/A'
      ];
    });

    drawTable(
      ['Date', 'Meal Details', 'Fruits', 'Supplier'],
      menuRows.length
        ? menuRows
        : [['No menus', '-', '-', '-']],
      [75, 230, 85, 105]
    );

    // Principal review
    drawHeading('Principal Review');

    drawTable(
      ['Description', 'Details'],
      [
        ['Approval Status', report.status.toUpperCase()],
        ['Reviewed By', report.reviewedBy?.name || 'Not reviewed'],
        ['Review Comment', report.reviewComment || 'No comments']
      ],
      [130, 365]
    );

    // Generation information
    drawHeading('Report Information');

    drawTable(
      ['Description', 'Details'],
      [
        ['Generated By', report.generatedBy?.name || 'N/A'],
        ['Generated On', formatDate(report.createdAt)]
      ],
      [130, 365]
    );

    // Add page numbers without creating extra pages
    const pageRange = doc.bufferedPageRange();

    for (let i = 0; i < pageRange.count; i++) {
      doc.switchToPage(i);

      doc.save();

      doc.font('Helvetica')
        .fontSize(8)
        .fillColor('#666666');

      doc.text(
        `NutriSchool | ${monthName} ${report.year} | Page ${i + 1} of ${pageRange.count}`,
        margin,
        doc.page.height - 30,
        {
          width: tableWidth,
          align: 'center',
          lineBreak: false
        }
      );

      doc.restore();
    }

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


// Share monthly report with supplier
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
