import React, { useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import ReservationCard from "./ReservationCard";
import { Reservation, ReservationListProps } from "../../../../types/reservationTypes";

interface Props extends ReservationListProps {
  reservations: Reservation[];
  totalPages: number;
  onPageChange: (page: number) => void;
  currentPage: number;
}

export default function ReservationList({
  currentTab,
  reservations = [],
  totalPages,
  onPageChange,
  currentPage,
}: Props) {
  const handleApprove = useCallback(() => {
  }, []);

  const handleLoaned = useCallback(() => {
  }, []);

  const handleReturn = useCallback(() => {
  }, []);

  if (!reservations.length) {
    return (
      <Box className="listContentBox">
        <Typography variant="h6">No reservations found.</Typography>
      </Box>
    );
  }

  return (
    <Box className="reservationList">
      {totalPages > 1 && (
        <Box className="paginationBox">
          <Pagination 
            color="primary" 
            count={totalPages} 
            page={currentPage} 
            onChange={(_, v) => onPageChange(v)} 
          />
        </Box>
      )}
      <Box>
        {reservations.map((res) => (
          <ReservationCard
            key={res.id}
            reservationId={res.id}
            bookId={res.bookId}
            coverImage={res.coverImage}
            lastName={res.userLastName || ""}
            username={`${res.userFirstName || ""}`}
            bookName={res.bookTitle || ""}
            isbn={res.isbn || ""}
            bookCopyId={res.bookCopyId}
            loanedDate={res.loanedDate || ""}
            completedDate={res.completedDate || ""}
            decisionDate={res.decisionDate || ""}
            createdDate={new Date(res.createdDate).toLocaleDateString()}
            currentTab={currentTab}
            beforeImageUrl={res.beforeImageUrl}
            afterImageUrl={res.afterImageUrl}
            onApprove={handleApprove}
            onLoaned={handleLoaned}
            onReturn={handleReturn}
          />
        ))}
      </Box>
      {totalPages > 1 && (
        <Box className="paginationBox">
          <Pagination 
            color="primary" 
            count={totalPages} 
            page={currentPage} 
            onChange={(_, v) => onPageChange(v)} 
          />
        </Box>
      )}
    </Box>
  );
}