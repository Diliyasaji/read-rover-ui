import axios from "axios";
import { axiosInstanceReservation } from "./ReservationInterceptor";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
 export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
  
axiosInstance.interceptors.request.use(
  (config) => {
    const token = axiosInstance.defaults.headers.common["Authorization"];
    if (token) config.headers.Authorization = token;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = (token: string | null) => {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axiosInstanceReservation.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"];
    delete axiosInstanceReservation.defaults.headers.common["Authorization"];
  }
};
