const PDFDocument = require('pdfkit');

/**
 * Generate Student Report PDF
 */
const generateStudentReportPDF = (students, dateRange) => {
    const doc = new PDFDocument({ margin: 50 });

    // Header
    doc.fontSize(20).text('Student Record System', { align: 'center' });
    doc.fontSize(14).text('Registration Report', { align: 'center' });
    doc.moveDown();

    if (dateRange) {
        doc.fontSize(10).text(`Period: ${dateRange.start} to ${dateRange.end}`, { align: 'center' });
        doc.moveDown();
    }

    // Summary
    doc.fontSize(12).text(`Total Records: ${students.length}`, { underline: true });
    doc.moveDown();

    // Table Headers
    const tableTop = 180;
    doc.fontSize(10).text('Roll No', 50, tableTop, { bold: true });
    doc.text('Name', 150, tableTop, { bold: true });
    doc.text('Course', 300, tableTop, { bold: true });
    doc.text('Admission Date', 450, tableTop, { bold: true });

    doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

    // Table Rows
    let y = tableTop + 25;
    students.forEach((student, index) => {
        if (y > 700) {
            doc.addPage();
            y = 50;
        }

        doc.text(student.rollNumber, 50, y);
        doc.text(`${student.firstName} ${student.lastName}`, 150, y);
        doc.text(student.courseId?.courseName || 'N/A', 300, y);
        doc.text(new Date(student.admissionDate).toLocaleDateString(), 450, y);

        y += 20;
    });

    doc.end();
    return doc;
};

module.exports = { generateStudentReportPDF };
