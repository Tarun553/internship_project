import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (userData) => api.post('/auth/login', userData),
};

// Candidate API
export const candidateAPI = {
  // Public route for candidates to self-register
  addCandidatePublic: (formData) => {
    return api.post('/public', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  // Protected route for interviewers
  addCandidate: (formData) => {
    return api.post('/candidate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getAllCandidates: () => api.get('/candidate'),
};

// Interview API
export const interviewAPI = {
  startInterview: (data) => api.post('/interview/start', data),
  submitAnswer: (data) => api.post('/interview/answer', data),
  getInterviewStatus: (candidateId, interviewIndex) => 
    api.get(`/interview/status/${candidateId}/${interviewIndex}`),
};

// Public API (no auth required)
export const publicAPI = {
  addCandidate: (formData) => {
    return api.post('/public', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  startInterview: (data) => api.post('/interview/start', data),
  submitAnswer: (data) => api.post('/interview/answer', data),
  getInterviewStatus: (candidateId, interviewIndex) => 
    api.get(`/interview/status/${candidateId}/${interviewIndex}`),
};

export default api;