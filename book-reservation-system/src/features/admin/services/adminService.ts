import { axiosInstance } from "../../../service/interceptor/Interceptor";
import { AddBookDetails } from "../types/AdminTypes";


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
export const addBookByAdmin = async (bookData: any) => {
  const response = await API.post("/Book", bookData);
  return response.data;
};
