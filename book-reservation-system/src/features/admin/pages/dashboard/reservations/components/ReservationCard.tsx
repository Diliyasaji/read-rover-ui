import React, { useState, useRef } from "react";
import { Box, Typography, Button, Snackbar, Alert } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import "../reservations.css";
import { ReservationCardProps, ReservationStatus } from "../../../../types/adminTypes";
import { changeStatusToApprove, changeStatusToReject } from "../../../../services/reservationService";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../../../redux/store";
import { approveReservationThunk, rejectReservationThunk } from "../redux/reservationThunk";

const ReservationCard: React.FC<ReservationCardProps> = ({
  image,
  username,
  bookName,
  isbn,
  requestedDate,
  currentTab,
  beforeImage,
  afterImage,
  reservationId,
  bookId,
  userId,
  coverImageUrl,

  onUpdateList,
}) => {
  const [afterImg, setAfterImg] = useState(afterImage || "");
  const [snack, setSnack] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAfterImg(url);
    }
  };

  const isActionEnabled =
    currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned ? Boolean(afterImg) : true;

  const handleSnackClose = () => setSnack({ ...snack, open: false });

  const dispatch = useDispatch<AppDispatch>();

  const handleApprove = () => {
    dispatch(approveReservationThunk(reservationId, bookId ))
      .then(() => {
        setSnack({ open: true, message: "Reservation approved successfully!", severity: "success" });
        if (onUpdateList) onUpdateList();
      })
      .catch(() => {
        setSnack({ open: true, message: "Failed to approve reservation.", severity: "error" });
      });
  };

  const handleReject = () => {
    dispatch(rejectReservationThunk( reservationId, bookId ))
      .then(() => {
        setSnack({ open: true, message: "Reservation rejected successfully!", severity: "success" });
        if (onUpdateList) onUpdateList();
      })
      .catch(() => {
        setSnack({ open: true, message: "Failed to reject reservation.", severity: "error" });
      });
  };

  return (
    <Box className="reservation-card">
      <img src={image} alt={bookName} className="reservation-card-image" />

      <Box className="reservation-card-grid">
        <Box className="reservation-info-pair">
          <Typography className="reservation-label">Requested By:</Typography>
          <Typography className="reservation-value">{username}</Typography>
        </Box>
        <Box className="reservation-info-pair">
          <Typography className="reservation-label">Book:</Typography>
          <Typography className="reservation-value">{bookName}</Typography>
        </Box>
        <Box className="reservation-info-pair">
          <Typography className="reservation-label">ISBN:</Typography>
          <Typography className="reservation-value">{isbn}</Typography>
        </Box>
        <Box className="reservation-info-pair">
          <Typography className="reservation-label">Requested At:</Typography>
          <Typography className="reservation-value">{requestedDate}</Typography>
        </Box>
      </Box>

      {(currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned) && (
        <Box className="reservation-upload">
          {!afterImg ? (
            <Button variant="contained" component="label" className="upload-btn">
              Upload Image
              <input type="file" hidden accept="image/*" ref={fileRef} onChange={handleImageChange} />
            </Button>
          ) : (
            <Box className="preview-container" onClick={() => fileRef.current?.click()}>
              <img src={afterImg} alt="Uploaded Preview" className="reservation-card-image preview-image" />
              <Box className="preview-overlay">Change Image</Box>
              <input type="file" hidden accept="image/*" ref={fileRef} onChange={handleImageChange} />
            </Box>
          )}
        </Box>
      )}

      <Box className="reservation-card-actions">
        {currentTab === ReservationStatus.Pending && (
          <>
            <Button
              variant="contained"
              startIcon={<CheckIcon />}
              onClick={handleApprove}
              className="approve-btn"
            >
              Accept
            </Button>
            <Button
              variant="outlined"
              startIcon={<CloseIcon />}
              onClick={handleReject}
              className="reject-btn"
            >
              Reject
            </Button>
          </>
        )}

        {currentTab === ReservationStatus.Approved && (
          <Button variant="contained" onClick={handleApprove} className="approve-btn">
            Reserve
          </Button>
        )}

        {currentTab === ReservationStatus.Loaned && (
          <Button variant="contained" className="approve-btn" disabled={!isActionEnabled}>
            Loan
          </Button>
        )}

        {currentTab === ReservationStatus.Returned && (
          <Button variant="contained" className="approve-btn" disabled={!isActionEnabled}>
            Return
          </Button>
        )}
      </Box>

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={handleSnackClose}>
        <Alert onClose={handleSnackClose} severity={snack.severity} sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ReservationCard;
