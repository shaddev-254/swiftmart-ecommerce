// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://swiftmart-ecommerce.onrender.com', // Your backend base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

  