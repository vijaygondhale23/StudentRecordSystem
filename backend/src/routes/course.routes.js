const express = require('express');
const {
    createCourse,
    getCourses,
    getAllCourses,
    getCourse,
    updateCourse,
    deleteCourse,
} = require('../controllers/course.controller');

const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
    .get(getCourses)
    .post(createCourse);

router.get('/all', getAllCourses);

router.route('/:id')
    .get(getCourse)
    .put(updateCourse)
    .delete(deleteCourse);

module.exports = router;
