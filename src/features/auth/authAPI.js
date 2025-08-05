import axios from 'axios';

const BASE_URL = 'http://localhost:5001/api'; // Update with your backend URL

export const loginAPI = async (credentials) => {
  const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
  return response.data;
};

export const registerAPI = async (data) => {
  const response = await axios.post(`${BASE_URL}/auth/signup`, data);
  return response.data;
};
