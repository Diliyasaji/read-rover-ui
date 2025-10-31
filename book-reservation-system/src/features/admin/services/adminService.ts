import { axiosInstance } from "../../../service/interceptor/Interceptor";

import {
  AddBookCopiesResponse,
  AddCopiesRequest,
  BookDetails,
  BookPage,
  CatalogPaginationParams,
  UpdateBookRequest,
  UpdateBookResponse,
} from "../types/adminTypes";

export const addBookByAdmin = async (bookData: FormData) => {
  const response = await axiosInstance.post("/v1/books", bookData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};



export const getAllBooks = async (params: CatalogPaginationParams) => {
  try {
    const response = await axiosInstance.get("/v1/books", {
      params,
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

    const response = await axiosInstance.get("/v1/books", { params });
    return response.data;
  } catch (error) {
    console.error("Error searching books:", error);
    throw error;
  }
};

export const keywordSearch = async (keyword: string, page = 1, size = 15) => {
  const response = await axiosInstance.get("/v1/books", {
    params: { keyword, page, size },
  });
  return response.data;
};
export const getBookByIsbn = async (isbn: string) => {
    const response = await axiosInstance.get(`/v1/books/by-isbn/${isbn}`, {
      validateStatus: (status) => true,
    });
    return response;
};

export const getBookDetailsByGoogle = async (isbn: string) => {
  const response = await axiosInstance.get(`/v1/integrations/google-books`, {
    params: { isbn },
  });
  return response.data;
};

export async function getBookById(id: number) {
  const { data } = await axiosInstance.get<BookDetails>(`/v1/books/${id}`);
  return data;
}

export async function updateBookByAdmin(
  id: number,
  payload: UpdateBookRequest
) {
  const res = await axiosInstance.put<UpdateBookResponse>(
    `/v1/books/${id}`,
    payload
  );
  return res.data;
}
export async function getBooks(page = 1, size = 12) {
  const { data } = await axiosInstance.get<BookPage>(`/v1/books`, {
    params: { page, size },
  });
  return data;
}
export async function addCopiesByAdmin(id: number, payload: AddCopiesRequest) {
  const { data } = await axiosInstance.post<{
    isSuccess: boolean;
    message: string;
    data?: AddBookCopiesResponse;
    error?: string;
  }>(`/v1/books/${id}/copies`, payload);
  return data;
}
export async function getAvailableCount(id: number) {
  const { data } = await axiosInstance.get<{
    isSuccess: boolean;
    message: string;
    data?: { totalItems: number };
  }>(`/v1/books/${id}/copies`, {
    params: { page: 1, size: 1, onlyAvailable: true, includeDeleted: false },
  });

  return data?.data?.totalItems ?? 0;
}

export async function getCopiesForBook(
  id: number,
  page = 1,
  size = 18,
  onlyAvailable = true,
  includeDeleted = false
) {
  const params: any = { page, size, includeDeleted };
  if (onlyAvailable) params.onlyAvailable = true;

  const { data } = await axiosInstance.get(`/v1/books/${id}/copies`, { params });
  return data;
}

export async function deleteCopiesByAdmin(
  bookId: number,
  bookCopyIds: string[]
) {
  const { data } = await axiosInstance.delete<{
    isSuccess: boolean;
    message: string;
    data?: {
      bookId: number;
      requested: number;
      deleted: number;
      notDeletedIds: string[];
    };
  }>(`/v1/books/${bookId}/copies`, {
    data: { bookCopyIds },
  });
  return data;
}
export async function uploadBookCover(
  bookId: number,
  file: File
): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);

  const { data } = await axiosInstance.put(`/v1/books/${bookId}/cover`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  if (data?.isSuccess && data?.data) {
    return data.data;
  }

  throw new Error(data?.message || "Upload failed: no URL returned");
}
