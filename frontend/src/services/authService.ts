import api from '../utils/api';
import { User, RegisterData } from '../types';

// authService.ts
//import api from './api'; // axios instance

export const authService = {
  login: (email, password) => api.post('/users/login', { email, password }).then(res => res.data),
  register: (data) => api.post('/users/register', data).then(res => res.data),
  getCurrentUser: () => api.get('/users/me').then(res => res.data),
};
