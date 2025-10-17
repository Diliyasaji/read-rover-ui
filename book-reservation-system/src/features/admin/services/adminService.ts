import { axiosInstance } from "../../../service/interceptor/Interceptor";

import {
  BookDetails,
  BookPage,
  CatalogPaginationParams,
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

export const getAllBooks = async (params: CatalogPaginationParams) => {
  try {
    const response = await axiosInstance.get("/Book/all", {
      params
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};
export const browseKeywordSearch = async ({
  keyword = "",
  author = "",
  category = null,
  page = 1,
  size = 15,
}: {
  keyword?: string;
  author?: string;
  category?: number | null;
  page?: number;
  size?: number;
}) => {
  try {
    const params: any = {
      page,
      size,
    };

    if (keyword.trim()) params.keyword = keyword.trim();
    if (author.trim()) params.author = author.trim();
    if (category !== null) params.category = category;

    const response = await axiosInstance.get("/Book/search", { params });
    return response.data;
  } catch (error) {
    console.error("Error searching books:", error);
    throw error;
  }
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
