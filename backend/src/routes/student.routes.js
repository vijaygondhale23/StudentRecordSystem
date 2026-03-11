const express = require('express');
const {
    createStudent,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent,
    bulkStatusUpdate,
    getStats,
} = require('../controllers/student.controller');

const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/stats', getStats);

router.patch('/bulk-status', bulkStatusUpdate);

router.route('/')
    .get(getStudents)
    .post(createStudent);

router.route('/:id')
    .get(getStudent)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;
