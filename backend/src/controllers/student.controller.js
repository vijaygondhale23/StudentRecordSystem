const StudentProvider = require('../providers/student.provider');

exports.createStudent = async (req, res) => {
    try {
        const student = await StudentProvider.createStudent(req.body);
        res.status(201).json({ success: true, data: student });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getStudents = async (req, res) => {
    try {
        const result = await StudentProvider.getStudents(req.query);
        res.status(200).json({ success: true, ...result });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getStudent = async (req, res) => {
    try {
        const student = await StudentProvider.getStudentById(req.params.id);
        res.status(200).json({ success: true, data: student });
    } catch (err) {
        res.status(404).json({ success: false, error: err.message });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const student = await StudentProvider.updateStudent(req.params.id, req.body);
        res.status(200).json({ success: true, data: student });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        await StudentProvider.deleteStudent(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.bulkStatusUpdate = async (req, res) => {
    try {
        const { studentIds, status } = req.body;
        await StudentProvider.bulkUpdateStatus(studentIds, status);
        res.status(200).json({ success: true, data: 'Statuses updated successfully' });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const stats = await StudentProvider.getDashboardStats();
        res.status(200).json({ success: true, data: stats });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
