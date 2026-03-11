const express = require('express');
const {
    createSubject,
    getSubjects,
    getSubjectsByCourse,
    getSubject,
    updateSubject,
    deleteSubject,
} = require('../controllers/subject.controller');

const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getSubjects)
    .post(createSubject);

router.get('/course/:courseId', getSubjectsByCourse);

router.route('/:id')
    .get(getSubject)
    .put(updateSubject)
    .delete(deleteSubject);

module.exports = router;
