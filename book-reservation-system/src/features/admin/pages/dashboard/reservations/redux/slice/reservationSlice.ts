import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Reservation } from "../reservationThunk";

interface ReservationState {
  pending: Reservation[];
  approved: Reservation[];
  loaned: Reservation[];
  loading: boolean;
  error: string | null;
}

const initialState: ReservationState = {
  pending: [],
  approved: [],
  loaned: [],
  loading: false,
  error: null,
};

const reservationSlice = createSlice({
  name: "reservations",
  initialState,
  reducers: {
    setLoading: (state: ReservationState, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state: ReservationState, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setPendingReservations: (state: ReservationState, action: PayloadAction<Reservation[]>) => {
      state.pending = action.payload;
    },
    setApprovedReservations: (state: ReservationState, action: PayloadAction<Reservation[]>) => {
      state.approved = action.payload;
    },
    setLoanedReservations: (state: ReservationState, action: PayloadAction<Reservation[]>) => {
      state.loaned = action.payload;
    },

    approveReservation: (state: ReservationState, action: PayloadAction<number>) => {
      const id = action.payload;
      const approvedItem = state.pending.find((p) => p.reservationId === id);
      if (approvedItem) {
        state.approved.push(approvedItem);
        state.pending = state.pending.filter((p) => p.reservationId !== id);
      }
    },
    rejectReservation: (state: ReservationState, action: PayloadAction<number>) => {
      const id = action.payload;
      state.pending = state.pending.filter((p) => p.reservationId !== id);
    },
  },
});

export const {
  setLoading,
  setError,
  setPendingReservations,
  setApprovedReservations,
  setLoanedReservations,
  approveReservation,
  rejectReservation,
} = reservationSlice.actions;

export const reservationReducer = reservationSlice.reducer;
