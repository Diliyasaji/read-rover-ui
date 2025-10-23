import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  ReservationList,
  ChangeStatusResponse,
  Reservation,
} from "../../types/reservationTypes";

interface ReservationState {
  pending: Reservation[];
  approved: Reservation[];
  loaned: Reservation[];
  completed: Reservation[];
  loading: boolean;
  error: string | null;
  lastResponse: ChangeStatusResponse | null;
}

const initialState: ReservationState = {
  pending: [],
  approved: [],
  loaned: [],
  completed: [],
  loading: false,
  error: null,
  lastResponse: null,
};



const reservationSlice = createSlice({
  name: "reservations",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },

    setLastResponse: (state, action: PayloadAction<ChangeStatusResponse | null>) => {
      state.lastResponse = action.payload;
      state.loading = false;
      state.error = null;
    },

    clearLastResponse: (state) => {
      state.lastResponse = null;
    },

    setPendingReservations: (state, action: PayloadAction<Reservation[]>) => {
      state.pending = action.payload;
    },
    setApprovedReservations: (state, action: PayloadAction<Reservation[]>) => {
      state.approved = action.payload;
    },
    setLoanedReservations: (state, action: PayloadAction<Reservation[]>) => {
      state.loaned = action.payload;
    },
    setCompletedReservations: (state, action: PayloadAction<Reservation[]>) => {
      state.completed = action.payload;
    },

    approveReservation: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const item = state.pending.find((r) => r.reservationId === id);
      if (item) {
        state.pending = state.pending.filter((r) => r.reservationId !== id);
        state.approved.push(item);
      }
    },

    rejectReservation: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.pending = state.pending.filter((r) => r.reservationId !== id);
    },

    markLoaned: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const item = state.approved.find((r) => r.reservationId === id);
      if (item) {
        state.approved = state.approved.filter((r) => r.reservationId !== id);
        state.loaned.push(item);
      }
    },

    markReturned: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const item = state.loaned.find((r) => r.reservationId === id);
      if (item) {
        state.loaned = state.loaned.filter((r) => r.reservationId !== id);
        state.completed.push(item);
      }
    },

    clearAllReservations: (state) => {
      state.pending = [];
      state.approved = [];
      state.loaned = [];
      state.completed = [];
      state.loading = false;
      state.error = null;
      state.lastResponse = null;
    },
  },
});


export const {
  setLoading,
  setError,
  setLastResponse,
  clearLastResponse,
  setPendingReservations,
  setApprovedReservations,
  setLoanedReservations,
  setCompletedReservations,
  approveReservation,
  rejectReservation,
  markLoaned,
  markReturned,
  clearAllReservations,
} = reservationSlice.actions;


export const reservationReducer= reservationSlice.reducer;
