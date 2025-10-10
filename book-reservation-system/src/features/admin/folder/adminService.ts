import { axiosInstance } from "../../../service/interceptor/Interceptor";
import { BookSearchParams, CatalogPaginationParams } from "../types/adminTypes";

export const addBookByAdmin = async (bookData: any) => {
  const response = await axiosInstance.post("/Book", bookData);
  return response.data;
};
export const keywordSearch = async ({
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

export const getAllBooks = async ( params : CatalogPaginationParams) => {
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

export const searchBooks = async (params: BookSearchParams) => {
  try {
    const response = await axiosInstance.get("/Book/search", { params });
    return response.data;
  } catch (error) {
    console.error("Error searching books:", error);
    throw error;
  }
};