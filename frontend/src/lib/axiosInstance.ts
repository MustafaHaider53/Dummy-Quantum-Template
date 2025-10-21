

import axios, { type AxiosInstance } from 'axios';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ,
  timeout: 10000,
  withCredentials:true
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors and refresh tokens if necessary
axiosInstance.interceptors.response.use(
  (response) => response, // Just return the response if successful
  async (error) => {
    if (error.response && error.response.status === 401) {
      // Handle token expiration or invalid token scenario
      // Optionally, trigger a token refresh process
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
