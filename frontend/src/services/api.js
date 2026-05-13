import apiClient from './apiClient.js';

export const authAPI = {
  register: (name, email, password) =>
    apiClient.post('/auth/register', { name, email, password }),

  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),

  getProfile: () =>
    apiClient.get('/auth/profile'),
};

export const projectAPI = {
  createProject: (name, description) =>
    apiClient.post('/projects', { name, description }),

  getProjects: () =>
    apiClient.get('/projects'),

  getProjectById: (projectId) =>
    apiClient.get(`/projects/${projectId}`),

  updateProject: (projectId, updates) =>
    apiClient.put(`/projects/${projectId}`, updates),

  deleteProject: (projectId) =>
    apiClient.delete(`/projects/${projectId}`),
};

export const testCaseAPI = {
  generateTestCases: (projectId, requirementId) =>
    apiClient.post('/test-cases/generate', { projectId, requirementId }),

  getTestCases: (projectId, filters) =>
    apiClient.get(`/test-cases/${projectId}`, { params: filters }),

  updateTestCase: (testCaseId, updates) =>
    apiClient.put(`/test-cases/${testCaseId}`, updates),

  deleteTestCase: (testCaseId) =>
    apiClient.delete(`/test-cases/${testCaseId}`),
};
