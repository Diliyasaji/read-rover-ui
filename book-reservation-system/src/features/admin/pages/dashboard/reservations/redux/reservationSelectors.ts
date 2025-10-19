import { RootState } from "../../../../../../redux/store";
import { ReservationStatus } from "../../../../types/adminTypes";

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
