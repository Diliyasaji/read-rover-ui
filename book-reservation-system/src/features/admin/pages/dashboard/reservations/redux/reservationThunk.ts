import { AppDispatch } from "../../../../../../redux/store";
import {
  getAllApprovedBooks,
  getAllPendingBooks,
  changeStatusToApprove,
  changeStatusToReject,
} from "../../../../services/reservationService";
import { setApprovedReservations, setError, setLoading, setPendingReservations } from "./slice/reservationSlice";

export interface Reservation {
  reservationId: number;
  userId: number;
  bookId: number;
  image: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  beforeImage?: string;
  afterImage?: string;
  coverImageUrl?: string;
}

const mapReservationData = (data: any[]): Reservation[] =>
  data.map((item: any) => ({
    id:item.id,
    reservationId: item.id,
    userId: item.userId,
    bookId: item.bookId,
    image: item.coverImageUrl || "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg",
    username: `${item.userFirstName} ${item.userLastName}`,
    bookName: item.bookTitle,
    isbn: item.isbn || "",
    requestedDate: new Date(item.createdDate).toLocaleDateString(),
    beforeImage: item.beforeImage || "",
    afterImage: item.afterImage || "",
    coverImageUrl: item.coverImageUrl,
  }));

export const fetchPendingReservations = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const response = await getAllPendingBooks();
    if (response?.data) {
      dispatch(setPendingReservations(mapReservationData(response.data)));
    }
  } catch (error: any) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchApprovedReservations = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const response = await getAllApprovedBooks();
    if (response?.data) {
      dispatch(setApprovedReservations(mapReservationData(response.data)));
    }
  } catch (error: any) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const approveReservationThunk =
  (reservationId: number, bookId: number) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      await changeStatusToApprove({ reservationId, bookId });
      dispatch(fetchPendingReservations());
      dispatch(fetchApprovedReservations());
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const rejectReservationThunk =
  (reservationId: number, bookId: number) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      await changeStatusToReject({ reservationId, bookId });
      dispatch(fetchPendingReservations());
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };
