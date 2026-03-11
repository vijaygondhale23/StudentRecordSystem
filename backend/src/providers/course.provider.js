const Course = require('../models/Course.model');
const Student = require('../models/Student.model');

class CourseProvider {
    static async createCourse(data) {
        const existing = await Course.findOne({ courseCode: data.courseCode, isDeleted: false });
        if (existing) {
            throw new Error('Course code must be unique');
        }
        const course = await Course.create(data);
        return course;
    }

    static async getCourses(queryParams) {
        const { page = 1, limit = 10, search, status } = queryParams;

        // Build query
        const query = { isDeleted: false };

        if (search) {
            query.courseName = { $regex: search, $options: 'i' };
        }

        if (status) {
            query.status = status;
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const courses = await Course.find(query)
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ createdAt: -1 });

        const total = await Course.countDocuments(query);

        return {
            courses,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    static async getAllCourses() {
        return await Course.find({ isDeleted: false, status: 'Active' })
            .select('courseName courseCode duration _id')
            .sort({ courseName: 1 });
    }

    static async getCourseById(id) {
        const course = await Course.findOne({ _id: id, isDeleted: false });
        if (!course) throw new Error('Course not found');
        return course;
    }

    static async updateCourse(id, data) {
        // Check if course has students enrolled
        if (data.courseCode) {
            const course = await Course.findById(id);
            if (course && course.courseCode !== data.courseCode) {
                // Find if any active student is enrolled
                const students = await Student.countDocuments({ courseId: id, isDeleted: false });
                if (students > 0) {
                    throw new Error('Cannot change course code while students are enrolled');
                }
            }
        }

        const course = await Course.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
        if (!course || course.isDeleted) throw new Error('Course not found');
        return course;
    }

    static async deleteCourse(id) {
        // Check if active students enrolled
        const students = await Student.countDocuments({ courseId: id, isDeleted: false, status: 'Active' });
        if (students > 0) {
            throw new Error('Cannot delete course with active students');
        }

        const course = await Course.findById(id);
        if (!course) throw new Error('Course not found');

        course.isDeleted = true;
        course.status = 'Inactive';
        await course.save();

        return true;
    }
}

module.exports = CourseProvider;
