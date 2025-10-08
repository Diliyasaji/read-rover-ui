import { axiosInstance } from "../../../service/interceptor/Interceptor";

export const addBookByAdmin = async (bookData: any) => {
  const response = await axiosInstance.post("/Book", bookData);
  return response.data;
};
