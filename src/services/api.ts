import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1', // Ajuste para a URL correta do seu backend
});

// 👉 O CARTEIRO: Intercepta a requisição antes de sair do React e cola o Token
api.interceptors.request.use((config) => {
  // Busca o token salvo no cofre do navegador
  const token = localStorage.getItem('@SeplagFerias:token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});