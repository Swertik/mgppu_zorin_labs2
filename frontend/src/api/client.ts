import axios from 'axios';

// Используем порт 8080 (API Gateway)
const API_URL = 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Добавляем перехватчик для прикрепления JWT токена
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Перехватчик для обработки ошибок 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Удаляем невалидный токен
      localStorage.removeItem('token');
      localStorage.removeItem('alias');
      // Перезагружаем страницу для показа окна входа
      window.location.reload();
    }
    return Promise.reject(error);
  }
);
