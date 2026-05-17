import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const fetchUsers = () => api.get('/users');
export const fetchUser = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post('/users', data);
export const deleteUser = (id) => api.delete(`/users/${id}`);

export const fetchJobs = () => api.get('/jobs');
export const postJob = (data) => api.post('/jobs', data);

export const fetchDonations = (id) => api.get(`/donations/user/${id}`);
export const fetchAllDonations = () => api.get('/donations');
export const initiatePayment = (data) => api.post('/donations/initiate-payment', data);
export const verifyOTP = (data) => api.post('/donations/verify-otp', data);

export const fetchEvents = () => api.get('/events');
export const createEvent = (data) => api.post('/events', data);

export const fetchStories = () => api.get('/stories');
export const submitStory = (data) => api.post('/stories', data);
export const deleteStory = (id) => api.delete(`/stories/${id}`);

export const fetchFeedbacks = () => api.get('/feedbacks');
export const fetchFeedbackSummary = () => api.get('/feedbacks/summary');
export const submitFeedback = (data) => api.post('/feedbacks', data);
export const deleteFeedback = (id) => api.delete(`/feedbacks/${id}`);

export default api;
