import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// User endpoints
export const userAPI = {
    register: (data) => api.post('/users/register', data),
    getUser: (address) => api.get(`/users/${address}`),
    updateUser: (address, data) => api.put(`/users/${address}`, data),
    getAllUsers: () => api.get('/users')
};

// Project endpoints
export const projectAPI = {
    create: (data) => api.post('/projects', data),
    getAll: (params) => api.get('/projects', { params }),
    getById: (id) => api.get(`/projects/${id}`),
    update: (id, data) => api.put(`/projects/${id}`, data)
};

// Contribution endpoints
export const contributionAPI = {
    add: (data) => api.post('/contributions', data),
    getByProject: (projectId) => api.get(`/contributions/project/${projectId}`),
    getByUser: (address) => api.get(`/contributions/user/${address}`),
    getAll: () => api.get('/contributions')
};
