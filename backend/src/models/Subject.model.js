const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema(
    {
        subjectName: {
            type: String,
            required: [true, 'Please add a subject name'],
            minlength: 2,
            maxlength: 150,
        },
        subjectCode: {
            type: String,
            required: [true, 'Please add a subject code'],
        },
        courseId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Course',
            required: true,
        },
        credits: {
            type: Number,
            required: [true, 'Please add credits'],
            min: 1,
            max: 10,
        },
        semester: {
            type: Number,
            min: 1,
            max: 8,
        },
        description: {
            type: String,
            maxlength: 300,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate subject code per course
SubjectSchema.index({ subjectCode: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Subject', SubjectSchema);
