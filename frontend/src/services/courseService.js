import api from './api';

const courseService = {
    getCourses: async (params) => {
        const response = await api.get('/courses', { params });
        return response.data;
    },

    getAllCourses: async () => {
        const response = await api.get('/courses/all');
        return response.data;
    },

    getCourse: async (id) => {
        const response = await api.get(`/courses/${id}`);
        return response.data;
    },

    createCourse: async (data) => {
        const response = await api.post('/courses', data);
        return response.data;
    },

    updateCourse: async (id, data) => {
        const response = await api.put(`/courses/${id}`, data);
        return response.data;
    },

    deleteCourse: async (id) => {
        const response = await api.delete(`/courses/${id}`);
        return response.data;
    },
};

export default courseService;
