const Student = require('../models/Student.model');
const Course = require('../models/Course.model');
const mongoose = require('mongoose');
const { generateRollNumber } = require('../utils/rollNumber.util');

class StudentProvider {
    static async createStudent(data) {
        // Check if email already exists
        const existing = await Student.findOne({ email: data.email, isDeleted: false });
        if (existing) throw new Error('Student with this email already exists');

        // Make sure course exists
        const course = await Course.findById(data.courseId);
        if (!course || course.isDeleted) throw new Error('Course does not exist');

        // Auto-generate roll number
        data.rollNumber = await generateRollNumber(data.academicYear);

        const student = await Student.create(data);
        return student;
    }

    static async getStudents(queryParams) {
        const { page = 1, limit = 10, search, courseId, status, startDate, endDate } = queryParams;
        const query = { isDeleted: false };

        if (courseId) query.courseId = courseId;
        if (status) query.status = status;

        if (search) {
            query.$or = [
                { rollNumber: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } },
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
            ];
        }

        if (startDate && endDate) {
            query.admissionDate = {
                $gte: new Date(startDate),
                $lte: new Date(new Date(endDate).setHours(23, 59, 59))
            };
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Default limit should be high for report exports, so allow 1000 or similar
        const actualLimit = limit === 'all' ? 10000 : parseInt(limit);

        const studentsQuery = Student.find(query)
            .populate('courseId', 'courseName courseCode')
            .sort({ createdAt: -1 });

        if (limit !== 'all') {
            studentsQuery.skip(skip).limit(actualLimit);
        }

        const students = await studentsQuery.exec();
        const total = await Student.countDocuments(query);

        return {
            students,
            pagination: limit === 'all' ? {} : {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / actualLimit)
            }
        };
    }

    static async getStudentById(id) {
        const student = await Student.findOne({ _id: id, isDeleted: false })
            .populate('courseId', 'courseName duration')
            .populate('subjects', 'subjectName subjectCode credits');
        if (!student) throw new Error('Student not found');
        return student;
    }

    static async updateStudent(id, data) {
        if (data.email) {
            const existing = await Student.findOne({ email: data.email, _id: { $ne: id }, isDeleted: false });
            if (existing) throw new Error('Email is already taken by another student');
        }

        const student = await Student.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
        if (!student || student.isDeleted) throw new Error('Student not found');
        return student;
    }

    static async deleteStudent(id) {
        const student = await Student.findById(id);
        if (!student) throw new Error('Student not found');

        student.isDeleted = true;
        student.status = 'Inactive';
        await student.save();

        return true;
    }

    static async bulkUpdateStatus(studentIds, status) {
        if (!Array.isArray(studentIds) || studentIds.length === 0) {
            throw new Error('Please provide an array of student IDs');
        }
        await Student.updateMany(
            { _id: { $in: studentIds } },
            { $set: { status } },
            { runValidators: true }
        );
        return true;
    }

    static async getDashboardStats() {
        const totalCourses = await Course.countDocuments({ isDeleted: false });
        const totalSubjects = await mongoose.model('Subject').countDocuments({ isDeleted: false });
        const totalStudents = await Student.countDocuments({ isDeleted: false });

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const newRegistrationsThisMonth = await Student.countDocuments({
            isDeleted: false,
            createdAt: { $gte: oneMonthAgo }
        });

        const recentRegistrations = await Student.find({ isDeleted: false })
            .select('firstName lastName courseId admissionDate rollNumber')
            .populate('courseId', 'courseName')
            .sort({ createdAt: -1 })
            .limit(5);

        return {
            totalCourses,
            totalSubjects,
            totalStudents,
            newRegistrationsThisMonth,
            recentRegistrations
        };
    }
}

module.exports = StudentProvider;
