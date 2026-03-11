require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course.model');
const Subject = require('../models/Subject.model');
const Student = require('../models/Student.model');
const { generateRollNumber } = require('./rollNumber.util');

const coursesData = [
    {
        courseName: 'B.Tech in Computer Science',
        courseCode: 'CS-101',
        duration: '4 Years',
        description: 'Comprehensive study of computer systems and software engineering.',
    },
    {
        courseName: 'M.Sc in Information Technology',
        courseCode: 'IT-201',
        duration: '2 Years',
        description: 'Advanced IT management and software development.',
    },
    {
        courseName: 'Bachelor of Commerce',
        courseCode: 'BCOM-301',
        duration: '3 Years',
        description: 'Study of financial accounting, business laws, and economics.',
    },
    {
        courseName: 'Diploma in Civil Engineering',
        courseCode: 'DCE-401',
        duration: '3 Years',
        description: 'Fundamentals of infrastructure development and construction.',
    },
];

const subjectsData = [
    {
        subjectName: 'Data Structures & Algorithms',
        subjectCode: 'CS-DSA',
        credits: 4,
        semester: 3,
        courseCode: 'CS-101',
    },
    {
        subjectName: 'Operating Systems',
        subjectCode: 'CS-OS',
        credits: 3,
        semester: 4,
        courseCode: 'CS-101',
    },
    {
        subjectName: 'Discrete Mathematics',
        subjectCode: 'CS-DM',
        credits: 4,
        semester: 2,
        courseCode: 'CS-101',
    },
    {
        subjectName: 'Advanced Web Development',
        subjectCode: 'IT-AWD',
        credits: 4,
        semester: 1,
        courseCode: 'IT-201',
    },
    {
        subjectName: 'Cloud Computing',
        subjectCode: 'IT-CC',
        credits: 3,
        semester: 2,
        courseCode: 'IT-201',
    },
    {
        subjectName: 'Corporate Accounting',
        subjectCode: 'BCOM-CA',
        credits: 4,
        semester: 2,
        courseCode: 'BCOM-301',
    },
    {
        subjectName: 'Business Law',
        subjectCode: 'BCOM-BL',
        credits: 3,
        semester: 3,
        courseCode: 'BCOM-301',
    },
    {
        subjectName: 'Concrete Technology',
        subjectCode: 'DCE-CT',
        credits: 4,
        semester: 2,
        courseCode: 'DCE-401',
    },
    {
        subjectName: 'Structural Mechanics',
        subjectCode: 'DCE-SM',
        credits: 4,
        semester: 3,
        courseCode: 'DCE-401',
    },
];

const studentsData = [
    {
        firstName: 'Rahul',
        lastName: 'Sharma',
        email: 'rahul.sharma@example.in',
        phone: '9876543210',
        dateOfBirth: '2004-05-15',
        gender: 'Male',
        address: {
            street: 'MG Road',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560001',
        },
        courseCode: 'CS-101',
        academicYear: '2025-2026',
        guardianName: 'Amit Sharma',
        guardianPhone: '9123456780',
    },
    {
        firstName: 'Ananya',
        lastName: 'Iyer',
        email: 'ananya.iyer@example.in',
        phone: '9823456789',
        dateOfBirth: '2005-08-22',
        gender: 'Female',
        address: {
            street: 'Anna Salai',
            city: 'Chennai',
            state: 'Tamil Nadu',
            pincode: '600002',
        },
        courseCode: 'CS-101',
        academicYear: '2025-2026',
        guardianName: 'Venkatesh Iyer',
        guardianPhone: '9845012345',
    },
    {
        firstName: 'Arjun',
        lastName: 'Reddy',
        email: 'arjun.reddy@example.in',
        phone: '9701234567',
        dateOfBirth: '2003-11-30',
        gender: 'Male',
        address: {
            street: 'Banjara Hills',
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500034',
        },
        courseCode: 'IT-201',
        academicYear: '2025-2026',
        guardianName: 'Prasad Reddy',
        guardianPhone: '9440123456',
    },
    {
        firstName: 'Priya',
        lastName: 'Patel',
        email: 'priya.patel@example.in',
        phone: '9988776655',
        dateOfBirth: '2004-02-12',
        gender: 'Female',
        address: {
            street: 'C.G. Road',
            city: 'Ahmedabad',
            state: 'Gujarat',
            pincode: '380009',
        },
        courseCode: 'BCOM-301',
        academicYear: '2025-2026',
        guardianName: 'Rajesh Patel',
        guardianPhone: '9922110033',
    },
    {
        firstName: 'Vikram',
        lastName: 'Singh',
        email: 'vikram.singh@example.in',
        phone: '9001122334',
        dateOfBirth: '2005-01-05',
        gender: 'Male',
        address: {
            street: 'Civil Lines',
            city: 'Jaipur',
            state: 'Rajasthan',
            pincode: '302001',
        },
        courseCode: 'DCE-401',
        academicYear: '2025-2026',
        guardianName: 'Mahendra Singh',
        guardianPhone: '9822334455',
    },
    {
        firstName: 'Sneha',
        lastName: 'Mukherjee',
        email: 'sneha.m@example.in',
        phone: '9123654789',
        dateOfBirth: '2004-09-18',
        gender: 'Female',
        address: {
            street: 'Park Street',
            city: 'Kolkata',
            state: 'West Bengal',
            pincode: '700016',
        },
        courseCode: 'CS-101',
        academicYear: '2025-2026',
        guardianName: 'Sourav Mukherjee',
        guardianPhone: '9007011223',
    },
    {
        firstName: 'Aditya',
        lastName: 'Verma',
        email: 'aditya.v@example.in',
        phone: '8887776665',
        dateOfBirth: '2003-04-25',
        gender: 'Male',
        address: {
            street: 'Gomti Nagar',
            city: 'Lucknow',
            state: 'Uttar Pradesh',
            pincode: '226010',
        },
        courseCode: 'IT-201',
        academicYear: '2025-2026',
        guardianName: 'Prakash Verma',
        guardianPhone: '8765432109',
    },
    {
        firstName: 'Sanya',
        lastName: 'Malhotra',
        email: 'sanya.m@example.in',
        phone: '7770001112',
        dateOfBirth: '2005-06-30',
        gender: 'Female',
        address: {
            street: 'FC Road',
            city: 'Pune',
            state: 'Maharashtra',
            pincode: '411004',
        },
        courseCode: 'BCOM-301',
        academicYear: '2025-2026',
        guardianName: 'Kishore Malhotra',
        guardianPhone: '7001234567',
    },
];

const seedDemoData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding...');

        // Clear existing data (optional, but good for demo seeding)
        await Course.deleteMany({ isDeleted: false });
        await Subject.deleteMany({ isDeleted: false });
        await Student.deleteMany({ isDeleted: false });
        console.log('Cleared existing courses, subjects, and students.');

        // 1. Seed Courses
        const createdCourses = await Course.insertMany(coursesData);
        console.log(`${createdCourses.length} Courses seeded.`);

        // Create a mapping of courseCode to _id
        const courseIdMap = {};
        createdCourses.forEach((course) => {
            courseIdMap[course.courseCode] = course._id;
        });

        // 2. Seed Subjects
        const subjectsWithIds = subjectsData.map((sub) => ({
            ...sub,
            courseId: courseIdMap[sub.courseCode],
        }));
        const createdSubjects = await Subject.insertMany(subjectsWithIds);
        console.log(`${createdSubjects.length} Subjects seeded.`);

        // Create a mapping of courseCode to subject _id array
        const courseSubjectsMap = {};
        createdSubjects.forEach((sub) => {
            const courseCode = sub.subjectCode.split('-')[0];
            // Fix: The mapping logic needs to be more reliable. 
            // My subjectCodes are like "CS-DSA" and courseCodes are like "CS-101".
            // Let's find the course by prefix.
        });

        // Refined subject mapping
        createdSubjects.forEach((sub) => {
            const courseIdStr = sub.courseId.toString();
            if (!courseSubjectsMap[courseIdStr]) {
                courseSubjectsMap[courseIdStr] = [];
            }
            courseSubjectsMap[courseIdStr].push(sub._id);
        });

        // 3. Seed Students
        for (const studData of studentsData) {
            const courseId = courseIdMap[studData.courseCode];
            const rollNumber = await generateRollNumber(studData.academicYear);

            // Assign 2 random subjects from the course to the student
            const availableSubjects = courseSubjectsMap[courseId.toString()] || [];
            const studentSubjects = availableSubjects.slice(0, 2);

            await Student.create({
                ...studData,
                courseId,
                rollNumber,
                subjects: studentSubjects,
            });
        }
        console.log(`${studentsData.length} Students seeded.`);

        console.log('Demo data seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding demo data:', err);
        process.exit(1);
    }
};

seedDemoData();
