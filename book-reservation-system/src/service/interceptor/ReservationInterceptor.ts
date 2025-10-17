import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_RESERVATION_API_BASE_URL;
 export const axiosInstanceReservation = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
  
axiosInstanceReservation.interceptors.request.use(
  (config) => {
    const token = axiosInstanceReservation.defaults.headers.common["Authorization"];
    if (token) config.headers.Authorization = token;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstanceReservation.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
    }
    return Promise.reject(error);
  }
);


