// src/features/reservations/reservationSelectors.ts
import { RootState } from "../../../../../../app/store";
import { ReservationStatus } from "../../../../types/adminTypes";

// Selector for all reservations by tab
export const selectReservationsByStatus = (status: ReservationStatus) => (state: RootState) => {
  switch (status) {
    case ReservationStatus.Pending:
      return state.reservations.pending;
    case ReservationStatus.Approved:
      return state.reservations.approved;
    case ReservationStatus.Loaned:
      return state.reservations.loaned;
    default:
      return [];
  }
};

export const selectReservationsLoading = (state: RootState) => state.reservations.loading;

export const selectReservationsError = (state: RootState) => state.reservations.error;
