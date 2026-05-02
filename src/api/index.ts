// src/api/index.ts

import axios from 'axios';

const API_URL = 'https://cinemaguide.skillbox.cc';

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Важно для работы с cookie
  headers: {
    'Content-Type': 'application/json'
  }
});

// Добавим перехватчики для отладки
apiClient.interceptors.request.use(
  (config) => {
    console.log('API Request:', config);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    return Promise.reject(error);
  }
);

export default apiClient;
