import * as React from "react";
import { useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import ReservationCard from "./ReservationCard";
import { ReservationStatus } from "../../../../types/adminTypes";
import {
  fetchApprovedReservations,
  fetchPendingReservations,
} from "../redux/reservationThunk";
import { AppDispatch, RootState } from "../../../../../../redux/store";

interface ReservationListProps {
  currentTab: number;
  message?: string;
}

const ReservationList: React.FC<ReservationListProps> = ({ currentTab, message }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { pending, approved, loaned, loading, error } = useSelector(
    (state: RootState) => state.reservation
  );

  useEffect(() => {
    switch (currentTab) {
      case ReservationStatus.Pending:
        dispatch(fetchPendingReservations());
        break;
      case ReservationStatus.Approved:
        dispatch(fetchApprovedReservations());
        break;
      case ReservationStatus.Loaned:
        dispatch(fetchApprovedReservations());
        break;
      default:
        break;
    }
  }, [currentTab, dispatch]);

  const reservations =
    currentTab === ReservationStatus.Pending
      ? pending
      : currentTab === ReservationStatus.Approved
      ? approved
      : currentTab === ReservationStatus.Loaned
      ? loaned
      : [];

  if (loading && reservations.length === 0) {
    return (
      <Box className="loadingCircularBar">
        <CircularProgress />
      </Box>
    );
  }

  if (!reservations.length) {
    return (
      <Box className="list-content-box">
        <Typography variant="h6">{message || "No reservations found."}</Typography>
      </Box>
    );
  }

  return (
    <Box className="reservation-list">
      {reservations.map((r: any) => (
        <ReservationCard
          key={r.reservationId}
          image={r.coverImageUrl || r.image}
          username={r.username}
          bookName={r.bookTitle || r.bookName}
          isbn={r.isbn}
          requestedDate={new Date(r.createdDate || r.requestedDate).toLocaleDateString()}
          beforeImage={r.beforeImage}
          afterImage={r.afterImage}
          reservationId={r.reservationId}
          userId={r.userId}
          bookId={r.bookId}
          coverImageUrl={r.coverImageUrl}
          currentTab={currentTab}
          onUpdateList={() => {
            switch (currentTab) {
              case ReservationStatus.Pending:
                dispatch(fetchPendingReservations());
                break;
              case ReservationStatus.Approved:
                dispatch(fetchApprovedReservations());
                break;
              case ReservationStatus.Loaned:
                dispatch(fetchApprovedReservations());
                break;
            }
          }}
        />
      ))}
    </Box>
  );
};

export default ReservationList;
