import { axiosInstanceReservation } from "../../../service/interceptor/Interceptor";
import { ApiResponse, ChangeBookStatusRequest, ChangeStatusResponse, CompletedBookStatusRequest, LoanBookStatusRequest, ReservationList } from "../types/adminTypes";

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
export const changeStatusLoanedApi = async (
  payload: ChangeBookStatusRequest
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/loaned`,
    payload
  );
  return response.data;
};

export const changeLoanCompletedApi = async (
  payload: LoanBookStatusRequest
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const formData = new FormData();
  formData.append("reservationId", payload.reservationId.toString());
  formData.append("bookId", payload.bookId.toString());
  if (payload.beforeImageUrl) {
    formData.append("BeforeImageUrl", payload.beforeImageUrl);
  }

  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/loanedCompleted`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const changeStatusCompletedApi = async (
  payload: CompletedBookStatusRequest
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const formData = new FormData();
  formData.append("reservationId", payload.reservationId.toString());
  formData.append("bookId", payload.bookId.toString());
  if (payload.afterImageUrl) {
    formData.append("AfterImageUrl", payload.afterImageUrl);
  }

  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/completed`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};
export const getAllPendingBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
  const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllPendingBooks`);
  return response.data;
};
export const getAllApprovedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
  const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllApprovedBooks`);
  return response.data;
};
export const getAllLoanedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
  const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllLoaned`);
  return response.data;
};

export const getAllCompletedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
  const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllCompletedBooks`);
  return response.data;
};