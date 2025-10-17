import { axiosInstanceReservation } from "../../../service/interceptor/ReservationInterceptor"
import { ApproveBookPayload, ReserveBookPayload } from "../types/adminTypes";
import { ApiResponse } from "../types/adminTypes";
export const getAllPendingBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllPendingBooks");
    return response.data;
}
export const getAllApprovedBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllApprovedBooks");
    return response.data;
}
export const getAllLoanedBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllLoaned");
    return response.data;
}
export const approveBook = async(payload:ApproveBookPayload) => {
    const response =await axiosInstanceReservation.put("/Reservation/approve",payload)
    return response.data
}
export const rejectBook = async(payload:ApproveBookPayload) => {
    const response =await axiosInstanceReservation.put("/Reservation/reject",payload)
    return response.data
}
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
