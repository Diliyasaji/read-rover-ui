import { axiosInstance } from "../../../service/interceptor/Interceptor";

import {
  BookDetails,
  BookPage,
  UpdateBookRequest,
  UpdateBookResponse,
} from "../types/adminTypes";
import { Book } from "../types/adminTypes";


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
  const response = await axiosInstance.get("/Book/search", {
    params: { keyword, page, size },
  });
  return response.data;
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

export const getBookDetailsByGoogle = async (isbn: string) => {
  const response = await axiosInstance.get(`/Book/google/${isbn}`);
  return response.data;
};

export async function getBookById(id: number) {
  const { data } = await axiosInstance.get<BookDetails>(`/Book/${id}`);
  return data;
}

export async function updateBookByAdmin(
  id: number,
  payload: UpdateBookRequest
) {
  const res = await axiosInstance.put<UpdateBookResponse>(
    `/Book/${id}`,
    payload
  );
  console.log(res);
}
export async function getBooks(page = 1, size = 12) {
  const { data } = await axiosInstance.get<BookPage>(`/Book/all`, {
    params: { page, size },
  });
  return data;
}
