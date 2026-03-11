const Student = require('../models/Student.model');

/**
 * Auto-generate Roll Number (e.g., SRS-2026-0001)
 */
const generateRollNumber = async (academicYear) => {
    // Just use the start year or full string depending on format. Assuming format "2025-2026", we use "2025" or the whole thing.
    // The PRD says format SRS-YYYY-NNNN.

    const yearStr = academicYear.split('-')[0] || new Date().getFullYear().toString();
    const prefix = `SRS-${yearStr}-`;

    // Find the latest roll number for this year
    const lastStudent = await Student.findOne({ rollNumber: { $regex: `^${prefix}` } })
        .sort({ rollNumber: -1 })
        .select('rollNumber');

    let seqStr = '0001';

    if (lastStudent && lastStudent.rollNumber) {
        const lastSeq = parseInt(lastStudent.rollNumber.split('-')[2], 10);
        if (!isNaN(lastSeq)) {
            seqStr = (lastSeq + 1).toString().padStart(4, '0');
        }
    }

    return `${prefix}${seqStr}`;
};

module.exports = { generateRollNumber };
