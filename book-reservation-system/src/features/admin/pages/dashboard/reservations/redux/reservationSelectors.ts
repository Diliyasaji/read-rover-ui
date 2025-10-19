import { RootState } from "../../../../../../redux/store";
import { ReservationStatus } from "../../../../types/adminTypes";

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
