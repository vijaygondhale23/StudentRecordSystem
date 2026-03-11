const SubjectProvider = require('../providers/subject.provider');

exports.createSubject = async (req, res) => {
    try {
        const subject = await SubjectProvider.createSubject(req.body);
        res.status(201).json({ success: true, data: subject });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getSubjects = async (req, res) => {
    try {
        const result = await SubjectProvider.getSubjects(req.query);
        res.status(200).json({ success: true, ...result });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getSubjectsByCourse = async (req, res) => {
    try {
        const subjects = await SubjectProvider.getSubjectsByCourse(req.params.courseId);
        res.status(200).json({ success: true, data: subjects });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getSubject = async (req, res) => {
    try {
        const subject = await SubjectProvider.getSubjectById(req.params.id);
        res.status(200).json({ success: true, data: subject });
    } catch (err) {
        res.status(404).json({ success: false, error: err.message });
    }
};

exports.updateSubject = async (req, res) => {
    try {
        const subject = await SubjectProvider.updateSubject(req.params.id, req.body);
        res.status(200).json({ success: true, data: subject });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.deleteSubject = async (req, res) => {
    try {
        await SubjectProvider.deleteSubject(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
