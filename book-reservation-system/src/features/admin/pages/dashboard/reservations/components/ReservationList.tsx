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
      </Box>
    );
  }

  return (
    <Box className="reservation-list">
      {reservations.map((res) => (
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
    </Box>
  );
}
