import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllApprovedBooks, getAllPendingBooks } from "../../../../services/reservationService";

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
    reservationId: item.reservationId,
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

const createReservationThunk = (
  actionName: string,
  fetchFunction: () => Promise<any>
) =>
  createAsyncThunk<Reservation[], void, { rejectValue: string }>(
    actionName,
    async (_, { rejectWithValue }) => {
      try {
        const response = await fetchFunction();
        if (!response?.data) return [];
        return mapReservationData(response.data);
      } catch (err: any) {
        return rejectWithValue(err.message);
      }
    }
  );

export const fetchPendingReservations = createReservationThunk(
  "reservations/fetchPending",
  getAllPendingBooks
);
export const fetchApprovedReservations = createReservationThunk(
  "reservations/fetchApproved",
  getAllApprovedBooks
);
