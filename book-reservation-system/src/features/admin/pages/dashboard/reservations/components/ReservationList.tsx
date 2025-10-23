import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ReservationCard from "./ReservationCard";

import {
  ReservationList as ReservationData,
  ReservationListProps,
  ReservationStatus,
} from "../../../../types/reservationTypes";

import {
  getAllPendingBooksApi,
  getAllApprovedBooksApi,
  getAllLoanedBooksApi,
  getAllCompletedBooksApi,
} from "../../../../services/reservationService";
import Pagination from "@mui/material/Pagination";
import {
  ReservationStatus,
  ReservationListProps,
  Reservation,
} from "../../../../types/adminTypes";
import { searchReservations } from "../../../../services/reservationService";

export default function ReservationList({
  currentTab,
  message,
  reservations: propReservations,
}: ReservationListProps) {
  const [reservations, setReservations] = React.useState<Reservation[]>(propReservations || []);
  const [loading, setLoading] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  const fetchReservations = async (pageNumber = 1) => {
    setLoading(true);

    const statusMap = ["Pending", "Approved", "Loaned", "Returned"];
    const status = statusMap[currentTab];

    try {
      const response = await searchReservations({
        Status: status,
        page: pageNumber,
        size: 15,
      });

      if (response?.isSuccess && response.data?.reservations) {
        const formattedReservations = response.data.reservations.map((r: any) => ({
          username: r.username.split("@")[0],
          bookName: r.bookTitle,
          isbn: r.isbn,
          requestedDate: r.createdAt.split("T")[0],
          image: r.coverImageUrl,
        }));

        setReservations(formattedReservations);
        setTotalPages(response.data.totalPages || 1);
      } else {
        setReservations([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error("Error fetching reservations:", err);
      setReservations([]);
    }

    setLoading(false);
  };

  React.useEffect(() => {
    if (propReservations && propReservations.length > 0) {
      setReservations(propReservations);
      return;
    }

    fetchReservations(1);
  }, [currentTab, propReservations]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    fetchReservations(value);
  };

  if (loading) {
    return (
      <Box className="list-content-box">
        <Typography variant="h6">Loading reservations...</Typography>
      </Box>
    );
  }

  if (!reservations.length) {
export default function ReservationList({ currentTab, message }: ReservationListProps) {
  const [reservations, setReservations] = useState<ReservationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      setLoading(true);
      try {
        let response;
        switch (currentTab) {
          case ReservationStatus.Pending:
            response = await getAllPendingBooksApi();
            break;
          case ReservationStatus.Approved:
            response = await getAllApprovedBooksApi();
            break;
          case ReservationStatus.Loaned:
            response = await getAllLoanedBooksApi();
            break;
          case ReservationStatus.Completed:
            response = await getAllLoanedBooksApi();
            break;
          default:
            response = { isSuccess: false, data: [] };
            break;
        }

        if (response?.isSuccess) {
          setReservations(response.data || []);
        } else {
          setReservations([]);
          console.error("Failed to fetch reservations", response?.message);
        }
      } catch (err) {
        console.error("Error fetching reservations:", err);
        setReservations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [currentTab]);

  if (loading) {
    return (
      <Box className="list-content-box">
        <Typography variant="h6">Loading...</Typography>
      </Box>
    );
  }

  if (!reservations.length) {
    return (
      <Box className="list-content-box">
        <Typography variant="h6">No reservations found.</Typography>
      <Box className="list-content-box">
        <Typography variant="h6">No reservations found.</Typography>
      </Box>
    );
  }

  return (
    <Box className="reservation-list">
      {/* ✅ Top Pagination */}
      <Box display="flex" justifyContent="center" mt={2} mb={2}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>

      {reservations.map((r, index) => (
        <ReservationCard
          key={res.id}
          reservationId={res.id}
          bookId={res.bookId}
          coverImage={res.coverImageUrl}
          username={`${res.userFirstName || ""} ${res.userLastName || ""}`}
          bookName={res.bookTitle || ""}
          isbn={res.isbn || ""}
          bookCopyId={res.bookCopyId}
          createdDate={new Date(res.createdDate).toLocaleDateString()}
          key={index}
          bookTitle={r.bookName}
          createdAt={r.requestedDate}
          {...r}
          currentTab={currentTab}
          beforeImage={res.beforeImageUrl}
          afterImage={res.afterImageUrl}
          onApprove={() => {
          }}
          onLoaned={() => {
          }}
          onReturn={() => {
          }}
        />
      ))}

      {/* ✅ Bottom Pagination */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </Box>
  );
}