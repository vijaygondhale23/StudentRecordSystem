const CourseProvider = require('../providers/course.provider');

exports.createCourse = async (req, res) => {
    try {
        const course = await CourseProvider.createCourse(req.body);
        res.status(201).json({ success: true, data: course });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getCourses = async (req, res) => {
    try {
        const result = await CourseProvider.getCourses(req.query);
        res.status(200).json({ success: true, ...result });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getAllCourses = async (req, res) => {
    try {
        // For dropdowns
        const courses = await CourseProvider.getAllCourses();
        res.status(200).json({ success: true, data: courses });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getCourse = async (req, res) => {
    try {
        const course = await CourseProvider.getCourseById(req.params.id);
        res.status(200).json({ success: true, data: course });
    } catch (err) {
        res.status(404).json({ success: false, error: err.message });
    }
};

exports.updateCourse = async (req, res) => {
    try {
        const course = await CourseProvider.updateCourse(req.params.id, req.body);
        res.status(200).json({ success: true, data: course });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.deleteCourse = async (req, res) => {
    try {
        await CourseProvider.deleteCourse(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
