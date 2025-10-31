import { axiosInstanceReservation } from "../../../service/interceptor/Interceptor";
import { ApiResponse, ApproveBookPayload} from "../types/adminTypes";
import {ChangedBookStatusReject, ChangedBookStatusLoaned, ChangeStatusResponse, ChangedBookStatusCompleted, ReservationFilterRequest, ReservationList, ChangedBookStatusApprove } from '../../admin/types/reservationTypes';

export const getBookAvailability = async (bookId: number): Promise<ApiResponse<number> | null> => {
  try {
    const response = await axiosInstanceReservation.get<ApiResponse<number>>(`/api/Availability/BookAvailability/${bookId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching availability:", error);
    return null;
  }
};

export const reserveBook = async (bookId: number): Promise<string> => {
  try {
    const response = await axiosInstanceReservation.post<ApiResponse<null>>(`/v1/reservations`, { bookId });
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


export const getReservationsApi = async (
  filter: ReservationFilterRequest,
  page: number,
  size: number
): Promise<ApiResponse<ReservationList[]>> => {
  const params = { 
    status: filter.status,
    page,
    size
  };
  const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(
    `/v1/reservations`,
    { params }
  );
  return response.data;
};

export const changeStatusPendingToApproveApi = async (
  payload: ChangedBookStatusApprove
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const { reservationId, bookId } = payload;
  const response = await axiosInstanceReservation.patch<ApiResponse<ChangeStatusResponse>>(
    `/v1/reservations/${reservationId}`, {
      status: "approved",
      bookId,
    }
  );
  return response.data;
};


export const changeStatusApproveToLoanedApi = async (
  payload: ChangedBookStatusLoaned
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const formData = new FormData();
  formData.append("bookId", payload.bookId.toString());
  if (payload.beforeImage) {
    formData.append("BeforeImage", payload.beforeImage);
  }

  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/v1/reservations/${payload.reservationId}/loan`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const changeStatusLoanedToCompletedApi = async (
  payload: ChangedBookStatusCompleted
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const formData = new FormData();
  formData.append("bookId", payload.bookId.toString());
  if (payload.afterImage) {
    formData.append("AfterImage", payload.afterImage);
  }

  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/v1/reservations/${payload.reservationId}/completed`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};
export const changeStatusRejectedApi = async (
  payload: ChangedBookStatusReject
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const response = await axiosInstanceReservation.patch<ApiResponse<ChangeStatusResponse>>(
    `/v1/reservations/${payload.reservationId}/`, {
      status: "rejected",
      bookId: payload.bookId,
    }
  );
  return response.data;
};

export const changeStatusCancelApi = async (
  payload: ChangedBookStatusReject
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const response = await axiosInstanceReservation.patch<ApiResponse<ChangeStatusResponse>>(
    `/v1/reservations/${payload.reservationId}`, {
      status: "canceled",
      bookId: payload.bookId,
    }
  );
  return response.data;
};

export const changeStatusToApprove = async (payload: ApproveBookPayload) => {
  const response = await axiosInstanceReservation.patch(`/v1/reservations/${payload.reservationId}`, {
    status: "approved",
    bookId: payload.bookId,
  });
  return response.data;
};

export const changeStatusToReject = async (payload: ApproveBookPayload) => {
  const response = await axiosInstanceReservation.patch(`/v1/reservations/${payload.reservationId}`, {
    status: "rejected",
    bookId: payload.bookId,
  });
  return response.data;
};
export const getAllPendingBooks = async () => {
  const response = await axiosInstanceReservation.get("/Reservation/getAllPendingBooks");
  return response.data;
};

export const getAllApprovedBooks = async () => {
  const response = await axiosInstanceReservation.get("/Reservation/getAllApprovedBooks");
  return response.data;
};
 
export const searchReservations = async ({
  status,
  Username,
  ISBN,
  page = 1,
  size = 15,
  fromDate,
  toDate,
  sortOrder,
}: ReservationFilterRequest & { page?: number; size?: number; fromDate?: string; toDate?: string; sortOrder?: string }) => {
  try {
    const params: any = { page, size };
    if (status) params.Status = status;
    if (Username) params.Username = Username;
    if (ISBN) params.ISBN = ISBN;
    if (fromDate) params.FromDate = fromDate;
    if (toDate) params.ToDate = toDate;
    if (sortOrder) params.SortOrder = sortOrder;

    const response = await axiosInstanceReservation.get("/v1/reservations", { params });
    return response.data;
  } catch (error) {
    console.error("Error searching reservations:", error);
    throw error;
  }
};
