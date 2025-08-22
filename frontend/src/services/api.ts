// src/services/api.ts
import axios from 'axios';

// Create an axios instance with a base URL.
// All requests made with this instance will be prefixed with /api
const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example function to check the health of the API
export const checkApiHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    console.error('API health check failed:', error);
    throw error;
  }
};

// You will add your GET and POST functions here later