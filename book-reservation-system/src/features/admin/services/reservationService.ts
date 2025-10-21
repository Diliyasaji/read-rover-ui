import { axiosInstanceReservation } from "../../../service/interceptor/Interceptor";
import { ApproveBookPayload, ApiResponse } from "../types/adminTypes";

export const getAllPendingBooks = async () => {
  const response = await axiosInstanceReservation.get("/Reservation/getAllPendingBooks");
  return response.data;
};

export const getAllApprovedBooks = async () => {
  const response = await axiosInstanceReservation.get("/Reservation/getAllApprovedBooks");
  return response.data;
};

export const getAllLoanedBooks = async () => {
  const response = await axiosInstanceReservation.get("/Reservation/getAllLoaned");
  return response.data;
};

export const changeStatusToApprove = async (payload: ApproveBookPayload) => {
  console.log("Payload in service:", payload);
  const response = await axiosInstanceReservation.put("/Reservation/approved", payload);
  return response.data;
};

export const changeStatusToReject = async (payload: ApproveBookPayload) => {
  const response = await axiosInstanceReservation.put("/Reservation/reject", payload);
  return response.data;
};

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
    return response.data.message || "Reservation failed";
  } catch (error) {
    console.error("Error reserving book:", error);
    return "Error";
  }
};
