const Subject = require('../models/Subject.model');
const Student = require('../models/Student.model');

class SubjectProvider {
    static async createSubject(data) {
        const existing = await Subject.findOne({ subjectCode: data.subjectCode, courseId: data.courseId, isDeleted: false });
        if (existing) {
            throw new Error('Subject code must be unique within this course');
        }
        const subject = await Subject.create(data);
        return subject;
    }

    static async getSubjects(queryParams) {
        const { page = 1, limit = 10, search, courseId } = queryParams;

        const query = { isDeleted: false };

        if (courseId) {
            query.courseId = courseId;
        }

        if (search) {
            query.subjectName = { $regex: search, $options: 'i' };
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const subjects = await Subject.find(query)
            .populate('courseId', 'courseName courseCode')
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ createdAt: -1 });

        const total = await Subject.countDocuments(query);

        return {
            subjects,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    static async getSubjectsByCourse(courseId) {
        return await Subject.find({ courseId, isDeleted: false })
            .select('subjectName subjectCode credits semester _id')
            .sort({ subjectName: 1 });
    }

    static async getSubjectById(id) {
        const subject = await Subject.findOne({ _id: id, isDeleted: false }).populate('courseId', 'courseName');
        if (!subject) throw new Error('Subject not found');
        return subject;
    }

    static async updateSubject(id, data) {
        const subject = await Subject.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
        if (!subject || subject.isDeleted) throw new Error('Subject not found');
        return subject;
    }

    static async deleteSubject(id) {
        // Check if students have enrolled in this subject
        const students = await Student.countDocuments({ subjects: id, isDeleted: false });
        if (students > 0) {
            throw new Error('Cannot delete subject assigned to active students');
        }

        const subject = await Subject.findById(id);
        if (!subject) throw new Error('Subject not found');

        subject.isDeleted = true;
        await subject.save();

        return true;
    }
}

module.exports = SubjectProvider;
