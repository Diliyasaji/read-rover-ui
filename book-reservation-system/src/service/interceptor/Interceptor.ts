import axios, {  type AxiosHeaders } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const RESERVATION_API_BASE_URL = import.meta.env.VITE_RESERVATION_API_BASE_URL;

type AuthHeader = string | number | boolean | AxiosHeaders | string[];

 export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const axiosInstanceReservation = axios.create({
  baseURL: RESERVATION_API_BASE_URL,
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

const attachInterceptors = (instance: any) => {
  instance.interceptors.request.use(
    (config: { headers: { Authorization: AuthHeader }; }) => {
      const token = axiosInstance.defaults.headers.common["Authorization"];
      if (token) config.headers.Authorization = token;
      return config;
    },
    (error: any) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response: any) => response,
    (error: { response: { status: number; }; }) => {
      if (error.response?.status === 401) {
        console.warn("Unauthorized request — handle logout here if needed");
      }
      return Promise.reject(error);
    }
  );
};

attachInterceptors(axiosInstance);
attachInterceptors(axiosInstanceReservation);

export const setAuthToken = (token: string | null) => {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axiosInstanceReservation.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"];
    delete axiosInstanceReservation.defaults.headers.common["Authorization"];
  }
};
