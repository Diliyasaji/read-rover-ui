import { axiosInstance } from "../../../service/interceptor/Interceptor";
import { ApiEnvelope, BookCard, BookPage, UpdateBookRequest, UpdateBookResponse } from "../types/adminTypes";

// GET /api/Book/all?page=&size=
export async function getBooks(page = 1, size = 12) {
  const { data } = await axiosInstance.get<ApiEnvelope<BookPage>>(`/Book/all`, {
    params: { page, size },
  });
  return data;
}

// GET /api/Book/{id}
export async function getBookById(id: number) {
  const { data } = await axiosInstance.get<ApiEnvelope<BookCard>>(`/Book/${id}`);
  return data;
}

// PUT /api/Book/{id}
export async function updateBookByAdmin(id: number, payload: UpdateBookRequest) {
  const { data } = await axiosInstance.put<ApiEnvelope<UpdateBookResponse>>(`/Book/${id}`, payload);
  return data;
}