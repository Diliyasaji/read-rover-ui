import { axiosInstanceReservation } from "../../../service/interceptor/Interceptor";
import { ApiResponse } from "../types/adminTypes";

export const getBookAvailability = async (bookId: number): Promise<ApiResponse<number> | null> => {
  try {
    const response = await axiosInstanceReservation.get<ApiResponse<number>>(`/Availability/BookAvailability/${bookId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching availability:", error);
    return null;
  }
};

export const reserveBook = async (bookId: number): Promise<string> => {
  try {
    const response = await axiosInstanceReservation.post<ApiResponse<null>>(`/Reservation/reserve`, { bookId });
    const result = response.data;

    if (response.status === 200 && result.isSuccess) {
      return result.message;
    }

    return result.message || "Reservation failed";
  } catch (error) {
    console.error("Error reserving book:", error);
    return "Error";
  }
};
