import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ReservationCard from "./ReservationCard";
import { ReservationStatus } from "../../../../types/adminTypes";

interface Reservation {
  image: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  beforeImage?: string; 
  afterImage?: string;  
}

interface ReservationListProps {
  currentTab: number; 
  message?: string;
}

export default function ReservationList({ currentTab, message }: ReservationListProps) {
  //Mock data for demonstration
  const reservations: Reservation[] = [
    { image: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg", username: "Jane Smith", bookName: "The Book of Ichigo Ichie", isbn: "978-4027444122", requestedDate: "10/11/2025" },
    { image: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg", username: "Alice Williams", bookName: "Harry Potter and the Sorcerer’s Stone", isbn: "978-1634968234", requestedDate: "10/9/2025" },
  ];

  let filteredReservations = reservations;
  if (currentTab === 1) filteredReservations = reservations.slice(0, 1); 
  if (currentTab === 2) filteredReservations = reservations; 
  if (currentTab === 3) filteredReservations = reservations; 
  if (!filteredReservations.length) {
    return (
      <Box className="list-content-box" >
        <Typography variant="h6" >
          No reservations found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box className="reservation-list">
      {filteredReservations.map((r, index) => (
        <ReservationCard
          key={index}
          {...r}
          currentTab={currentTab}
          onApprove={currentTab === ReservationStatus.Pending ? () => alert(`${r.bookName} accepted!`) : undefined}
          onLoaned={currentTab === ReservationStatus.Loaned ? () => alert(`${r.bookName} marked as loaned!`) : undefined}
          onReturn={currentTab === ReservationStatus.Returned ? () => alert(`${r.bookName} returned!`) : undefined}
        />
      ))}
    </Box>
  );
}