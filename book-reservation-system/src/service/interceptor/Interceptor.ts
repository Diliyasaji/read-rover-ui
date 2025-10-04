import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: '/api',
});

axiosInstance.interceptors.request.use(
  function (config) {
    config.headers.Authorization = 'Bearer token';
    return config;
  },
  function (error) {
    
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  function (response) {
    console.log('Response:', response);
    return response;
  },
  function (error) {
    if (error.response && error.response.status === 401) {
      console.log('Unauthorized! Redirecting to login...');
    }
    return Promise.reject(error);
  }
);