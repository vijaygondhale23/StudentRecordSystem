import api from './api';

const studentService = {
    getStudents: async (params) => {
        const response = await api.get('/students', { params });
        return response.data;
    },

    getStudent: async (id) => {
        const response = await api.get(`/students/${id}`);
        return response.data;
    },

    createStudent: async (data) => {
        const response = await api.post('/students', data);
        return response.data;
    },

    updateStudent: async (id, data) => {
        const response = await api.put(`/students/${id}`, data);
        return response.data;
    },

    deleteStudent: async (id) => {
        const response = await api.delete(`/students/${id}`);
        return response.data;
    },

    bulkUpdateStatus: async (studentIds, status) => {
        const response = await api.patch('/students/bulk-status', { studentIds, status });
        return response.data;
    },

    getStats: async () => {
        const response = await api.get('/students/stats');
        return response.data;
    },
};

export default studentService;
