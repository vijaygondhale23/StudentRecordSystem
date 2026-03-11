const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema(
    {
        rollNumber: {
            type: String,
            unique: true,
            required: true,
        },
        firstName: {
            type: String,
            required: [true, 'Please add first name'],
            maxlength: 50,
        },
        lastName: {
            type: String,
            required: [true, 'Please add last name'],
            maxlength: 50,
        },
        email: {
            type: String,
            required: [true, 'Please add an email'],
            unique: true,
            lowercase: true,
            match: [
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                'Please add a valid email',
            ],
        },
        phone: {
            type: String,
            required: [true, 'Please add a phone number'],
            match: [/^\d{10}$/, 'Please add a valid 10-digit phone number'],
        },
        dateOfBirth: {
            type: Date,
            required: true,
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
            required: true,
        },
        address: {
            street: String,
            city: String,
            state: String,
            pincode: String,
        },
        courseId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Course',
            required: true,
        },
        subjects: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'Subject',
            },
        ],
        admissionDate: {
            type: Date,
            required: true,
            default: Date.now,
        },
        academicYear: {
            type: String,
            required: true,
        },
        guardianName: {
            type: String,
        },
        guardianPhone: {
            type: String,
            match: [/^\d{10}$/, 'Please add a valid 10-digit phone number'],
        },
        profilePhoto: {
            type: String,
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive', 'Graduated'],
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

module.exports = mongoose.model('Student', StudentSchema);
