import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (email: string, password: string, name: string, phone: string) => {
    const response = await api.post('/auth/register', { email, password, name, phone });
    return response.data;
  }
};

export const dashboardAPI = {
  getDashboardData: async () => {
    const response = await api.get('/dashboard');
    return response.data;
  }
};

export const appointmentsAPI = {
  getAppointments: async () => {
    const response = await api.get('/appointments');
    return response.data;
  }
};

export const prescriptionsAPI = {
  getPrescriptions: async () => {
    const response = await api.get('/prescriptions');
    return response.data;
  }
};

export const messagesAPI = {
  getMessages: async () => {
    const response = await api.get('/messages');
    return response.data;
  },
  
  sendMessage: async (message: string) => {
    const response = await api.post('/messages', { message });
    return response.data;
  }
};

export const paymentsAPI = {
  getPayments: async () => {
    const response = await api.get('/payments');
    return response.data;
  },
  
  payInvoice: async (paymentId: string) => {
    const response = await api.post(`/payments/${paymentId}/pay`);
    return response.data;
  }
};

export const carePlansAPI = {
  getCarePlans: async () => {
    const response = await api.get('/care-plans');
    return response.data;
  }
};

export default api;