const { format } = require('fast-csv');

/**
 * Generate Student CSV stream
 */
const generateStudentCSV = (students) => {
    const csvStream = format({ headers: true });

    students.forEach(student => {
        csvStream.write({
            'Roll Number': student.rollNumber,
            'First Name': student.firstName,
            'Last Name': student.lastName,
            'Email': student.email,
            'Phone': student.phone,
            'Course': student.courseId?.courseName || 'N/A',
            'Admission Date': new Date(student.admissionDate).toLocaleDateString(),
            'Academic Year': student.academicYear,
            'Status': student.status
        });
    });

    csvStream.end();
    return csvStream;
};

module.exports = { generateStudentCSV };
