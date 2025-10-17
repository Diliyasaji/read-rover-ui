import * as React from "react";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ReservationCard from "./ReservationCard";
import { ReservationStatus } from "../../../../types/adminTypes";
import { getAllPendingBooks, getAllApprovedBooks, getAllLoanedBooks } from "../../../../services/reservationService";
import { CircularProgress } from "@mui/material";

interface Reservation {
  reservationId: number;
  userId: number;
  bookId: number;
  image: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  beforeImage?: string;
  afterImage?: string;
  coverImageUrl?:string;
}

interface ReservationListProps {
  currentTab: number;
  message?: string;
}

export default function ReservationList({ currentTab, message }: ReservationListProps) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      let response;
      switch (currentTab) {
        case ReservationStatus.Pending:
          response = await getAllPendingBooks();
          break;
        case ReservationStatus.Loaned:
          response = await getAllLoanedBooks();
          break;
        case ReservationStatus.Approved:
          response = await getAllApprovedBooks();
          break;
        default:
          response = { data: [] };
      }

      if (response?.data) {
        const mappedData: Reservation[] = response.data.map((item: any) => ({
          reservationId: item.reservationId,
          userId: item.userId,
          bookId: item.bookId,
          image: item.coverImageUrl || "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg",
          username: `${item.userFirstName} ${item.userLastName}`,
          bookName: item.bookTitle,
          isbn: item.isbn || "",
          requestedDate: new Date(item.createdDate).toLocaleDateString(),
          beforeImage: item.beforeImage || "",
          afterImage: item.afterImage || "",
        }));
        setReservations(mappedData);
      } else {
        setReservations([]);
      }
    } catch (error) {
      console.error("Error fetching reservations:", error);
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchReservations();
  }, [currentTab]);

  if (loading) {
    return (
      <Box className="loadingCircularBar">
        <CircularProgress />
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
      {reservations.map((r) => (
        <ReservationCard
          key={r.reservationId}
          image={r.image}
          username={r.username}
          bookName={r.bookName}
          isbn={r.isbn}
          requestedDate={r.requestedDate}
          beforeImage={r.beforeImage}
          afterImage={r.afterImage}
          reservationId={r.reservationId}
          userId={r.userId}
          bookId={r.bookId}
          coverImageUrl={r.coverImageUrl}
          currentTab={currentTab}
          onUpdateList={fetchReservations}
        />
      ))}
    </Box>
  );
}
