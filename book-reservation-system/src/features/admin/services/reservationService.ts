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
export interface ReservationApiResponse {
  isSuccess: boolean;
  message: string;
  data: {
    totalReservations: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    reservations: {
      username: string;
      isbn: string;
      bookTitle: string;
      coverImageUrl: string;
      status: string;
      createdAt: string;
    }[];
  };
  error: any;
}

export const searchReservations = async (
  params: {
    Status?: string;
    Username?: string;
    ISBN?: string;
    FromDate?: string;
    ToDate?: string;
    page?: number;
    size?: number;
  } = {}
): Promise<ReservationApiResponse | null> => {
  try {
    const response = await axiosInstanceReservation.get<ReservationApiResponse>(
      `/Reservation/reservations`,
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error searching reservations:", error);
    return null;
  }
};
