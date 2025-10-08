import { axiosInstance } from "../../../service/interceptor/Interceptor";

const BASE = "/api/Book";

export async function getBookById(id: number) {
  const { data } = await axiosInstance.get(`${BASE}/${id}`);
  return data;
}


export async function updateBookByAdmin(id: number, payload: object) {
  const { data } = await axiosInstance.put(BASE, payload, { params: { bookId: id } });
  return data;
}
