import { createSlice } from "@reduxjs/toolkit";
import { fetchPendingReservations, fetchApprovedReservations, Reservation } from "../reservationThunk";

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
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingReservations.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPendingReservations.fulfilled, (state, action) => { state.loading = false; state.pending = action.payload; })
      .addCase(fetchPendingReservations.rejected, (state, action) => { state.loading = false; state.error = action.payload || "Failed to fetch pending"; });

    builder
      .addCase(fetchApprovedReservations.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchApprovedReservations.fulfilled, (state, action) => { state.loading = false; state.approved = action.payload; })
      .addCase(fetchApprovedReservations.rejected, (state, action) => { state.loading = false; state.error = action.payload || "Failed to fetch approved"; });

     },
});

export const reservationReducer = reservationSlice.reducer;
