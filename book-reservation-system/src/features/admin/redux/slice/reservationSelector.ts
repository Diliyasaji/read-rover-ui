import { RootState } from "../../../../redux/store";
import { ReservationStatus } from "../../types/reservationTypes";
export const selectReservationsByStatus = (status: ReservationStatus) => (state: RootState) => {
  switch (status) {
    case ReservationStatus.Pending:
      return state.reservation.pending;
    case ReservationStatus.Approved:
      return state.reservation.approved;
    case ReservationStatus.Loaned:
      return state.reservation.loaned;
    default:
      return [];
  }
};

export const selectReservationsLoading = (state: RootState) => state.reservation.loading;

export const selectReservationsError = (state: RootState) => state.reservation.error;

export const selectReservations = (state: RootState) => state.reservation;
export const selectReservationLoading = (state: RootState) => state.reservation.loading;
export const selectReservationError = (state: RootState) => state.reservation.error;
export const selectStatusChangeResponse = (state: RootState) => state.reservation.lastResponse;
 