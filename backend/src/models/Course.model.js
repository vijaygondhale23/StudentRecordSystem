const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
    {
        courseName: {
            type: String,
            required: [true, 'Please add a course name'],
            minlength: 3,
            maxlength: 150,
        },
        courseCode: {
            type: String,
            required: [true, 'Please add a course code'],
            unique: true,
            trim: true,
        },
        duration: {
            type: String,
            required: [true, 'Please add course duration (e.g. 2 Years)'],
        },
        description: {
            type: String,
            maxlength: 500,
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active',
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

module.exports = mongoose.model('Course', CourseSchema);
