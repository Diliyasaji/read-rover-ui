import { axiosInstance } from "../../../service/interceptor/Interceptor";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const API = axiosInstance.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const setAuthToken = (token: string) => {
  API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export const signUpAdmin = async (firstName: string, lastName: string) => {
  const response = await API.post("/users/signup", { firstName, lastName });
  return response.data;
};

export const signinAdmin = async () => {
  const response = await API.post("/users/signin");
  return response.data;
};
