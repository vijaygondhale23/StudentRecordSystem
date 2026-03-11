import api from './api';

const subjectService = {
    getSubjects: async (params) => {
        const response = await api.get('/subjects', { params });
        return response.data;
    },

    getSubjectsByCourse: async (courseId) => {
        const response = await api.get(`/subjects/course/${courseId}`);
        return response.data;
    },

    getSubject: async (id) => {
        const response = await api.get(`/subjects/${id}`);
        return response.data;
    },

    createSubject: async (data) => {
        const response = await api.post('/subjects', data);
        return response.data;
    },

    updateSubject: async (id, data) => {
        const response = await api.put(`/subjects/${id}`, data);
        return response.data;
    },

    deleteSubject: async (id) => {
        const response = await api.delete(`/subjects/${id}`);
        return response.data;
    },
};

export default subjectService;
