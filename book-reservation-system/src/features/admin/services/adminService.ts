import { axiosInstance } from "../../../service/interceptor/Interceptor";
import axios from "axios";
import { Book } from "../types/adminTypes";
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const addBookByAdmin = async (bookData: FormData) => {
  const response = await axiosInstance.post("/Book", bookData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};


export const getAllBooks = async (page = 1): Promise<Book[]> => {
  const response = await axiosInstance.get("/Book/all", { params: { page } });
  const data = response.data;

  return data?.data?.books || [];
};

export const keywordSearch = async (keyword: string, page = 1, size = 15) => {
  try {
    const response = await axiosInstance.get("/Book/search", {
      params: { keyword, page, size },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const getBookByIsbn = async (isbn: string) => {
  try {
    const response = await axiosInstance.get(`/Book/isbn/${isbn}`, {
      validateStatus: (status) => true,
    });
    return response;
  } catch (error) {
    console.error("Error fetching book:", error);
    throw error;
  }
};

export const getBookDetailsByGoogle = async(isbn:string)=>{
  try{
    const response= await axiosInstance.get(`/Book/google/${isbn}`)
    return response.data;
  }catch(error){
    throw error;
  }
}

