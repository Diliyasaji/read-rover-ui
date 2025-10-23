import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import ReservationCard from "./ReservationCard";
import { Reservation, ReservationListProps } from "../../../../types/reservationTypes";

export default function ReservationList({
  currentTab,
  message,
  reservations = [],
}: ReservationListProps & { reservations?: Reservation[] }) {
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  React.useEffect(() => {
    setTotalPages(Math.max(1, Math.ceil(reservations.length / 15)));
  }, [reservations]);

  if (!reservations.length) {
    return (
      <Box className="list-content-box">
        <Typography variant="h6">No reservations found.</Typography>
      </Box>
    );
  }

  return (
    <Box className="reservation-list">
      {/* Pagination Top */}
      <Box display="flex" justifyContent="center" mt={2} mb={2}>
        <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)} color="primary" />
      </Box>

      {reservations.map((res) => (
        <ReservationCard
          key={res.id}
          reservationId={res.id}
          bookId={res.bookId}
          coverImage={res.coverImage}
          username={`${res.userFirstName || ""} ${res.username || ""}`}
          bookName={res.bookTitle || ""}
          isbn={res.isbn || ""}
          bookCopyId={res.bookCopyId}
          createdDate={new Date(res.createdDate).toLocaleDateString()}
          currentTab={currentTab}
          beforeImage={res.beforeImage}
          afterImage={res.afterImage}
          onApprove={() => {}}
          onLoaned={() => {}}
          onReturn={() => {}}
        />
      ))}

      {/* Pagination Bottom */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)} color="primary" />
      </Box>
    </Box>
  );
}
