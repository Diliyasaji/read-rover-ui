import React, { useState, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import "../reservations.css";
import { ReservationStatus } from "../../../../types/adminTypes";

interface ReservationCardProps {
  image: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  currentTab: number;
  beforeImage?: string;
  afterImage?: string;
  onApprove?: () => void;
  onLoaned?: () => void;
  onReturn?: () => void;
}

const ReservationCard: React.FC<ReservationCardProps> = ({
  image,
  username,
  bookName,
  isbn,
  requestedDate,
  currentTab,
  beforeImage,
  afterImage,
  onApprove,
  onLoaned,
  onReturn,
}) => {
  const [afterImg, setAfterImg] = useState(afterImage || "");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAfterImg(url);
    }
  };

  const isActionEnabled =
    (currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned) ? Boolean(afterImg) : true;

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
              <input
                type="file"
                hidden
                accept="image/*"
                ref={fileRef}
                onChange={handleImageChange}
              />
            </Button>
          ) : (
            <Box
              className="preview-container"
              onClick={() => fileRef.current?.click()}
            >
              <img
                src={afterImg}
                alt="Uploaded Preview"
                className="reservation-card-image preview-image"
              />
              <Box className="preview-overlay">Change Image</Box>
              <input
                type="file"
                hidden
                accept="image/*"
                ref={fileRef}
                onChange={handleImageChange}
              />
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
              onClick={onApprove}
              className="approve-btn"
            >
              Accept
            </Button>
            <Button
              variant="outlined"
              startIcon={<CloseIcon />}
              onClick={() => alert(`${bookName} rejected!`)}
              className="reject-btn"
            >
              Reject
            </Button>
          </>
        )}
        {currentTab === ReservationStatus.Approved && (
          <Button
            variant="contained"
            onClick={onApprove}
            className="approve-btn"
          >
            Approve
          </Button>
        )}
        {currentTab === ReservationStatus.Loaned && (
          <Button
            variant="contained"
            onClick={onLoaned}
            className="approve-btn"
            disabled={!isActionEnabled}
          >
            Loan
          </Button>
        )}
        {currentTab === ReservationStatus.Returned && (
          <Button
            variant="contained"
            onClick={onReturn}
            className="approve-btn"
            disabled={!isActionEnabled}
          >
            Return
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default ReservationCard;
