import { axiosInstanceReservation } from "../../../service/interceptor/Interceptor";
import { ApiResponse, ApproveBookPayload} from "../types/adminTypes";
import {ChangedBookStatusReject, ChangedBookStatusLoaned, ChangeStatusResponse, ChangedBookStatusReturned, ChangedBookStatusCompleted, ReservationFilterRequest, ReservationList } from '../../admin/types/reservationTypes';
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
    `/Reservation/reservations`,
    { params }
  );
  return response.data;
};

export const changeStatusApproveToLoanedApi = async (
  payload: ChangedBookStatusLoaned
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/approved`,
    payload
  );
  return response.data;
};


export const changeStatusLoanedToReturnedApi = async (
  payload: ChangedBookStatusReturned
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const formData = new FormData();
  formData.append("reservationId", payload.reservationId.toString());
  formData.append("bookId", payload.bookId.toString());
  if (payload.beforeImageUrl) {
    formData.append("BeforeImageUrl", payload.beforeImageUrl);
  }

  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/loaned`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const changeStatusReturnedToCompletedApi = async (
  payload: ChangedBookStatusCompleted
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
export const changeStatusRejectedApi = async (
  payload: ChangedBookStatusReject
): Promise<ApiResponse<ChangeStatusResponse>> => {
  const response = await axiosInstanceReservation.put<ApiResponse<ChangeStatusResponse>>(
    `/Reservation/reject`,
    payload
  );
  return response.data;
};
// export const getAllPendingBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
//   const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllPendingBooks`);
//   return response.data;
// };
// export const getAllApprovedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
//   const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllApprovedBooks`);
//   return response.data;
// };
// export const getAllLoanedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
//   const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllLoaned`);
//   return response.data;
// };

// export const getAllCompletedBooksApi = async (): Promise<ApiResponse<ReservationList[]>> => {
//   const response = await axiosInstanceReservation.get<ApiResponse<ReservationList[]>>(`/Reservation/getAllCompletedBooks`);
//   return response.data;
// };
export const changeStatusToApprove = async (payload: ApproveBookPayload) => {
  const response = await axiosInstanceReservation.put("/Reservation/approved", payload);
  return response.data;
};

export const changeStatusToReject = async (payload: ApproveBookPayload) => {
  const response = await axiosInstanceReservation.put("/Reservation/reject", payload);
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
 
 
// export const searchReservations = async (
//   params: {
//     Status?: string;
//     Username?: string;
//     ISBN?: string;
//     FromDate?: string;
//     ToDate?: string;
//     page?: number;
//     size?: number;
//   } = {}
// ): Promise<ApiResponse<any[]> | null> => {
//   try {
//     const response = await axiosInstanceReservation.get<ApiResponse<any[]>>(
//       `/Reservation/reservations`,
//       { params } 
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Error searching reservations:", error);
//     return null;
//   }
// };
export const searchReservations = async ({
  Status,
  Username,
  ISBN,
  page = 1,
  size = 15,
}: {
  Status?: string;
  Username?: string;
  ISBN?: string;
  page?: number;
  size?: number;
}) => {
  try {
    const params: any = { page, size };
    if (Status) params.Status = Status;
    if (Username) params.Username = Username;
    if (ISBN) params.ISBN = ISBN;

    const response = await axiosInstanceReservation.get("/Reservation/reservations", { params });
    return response.data;
  } catch (error) {
    console.error("Error searching reservations:", error);
    throw error;
  }
};
