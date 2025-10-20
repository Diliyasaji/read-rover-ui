import { useState, useRef } from "react";
import * as React from "react";

import {
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import "../reservations.css";

import { ReservationAction, ReservationCardProps, ReservationStatus } from "../../../../types/adminTypes";
import {
  changeLoanCompletedApi,
  changeStatusCompletedApi,
  changeStatusLoanedApi,
} from "../../../../services/reservationService";

import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";


const ReservationCard: React.FC<ReservationCardProps> = ({
  reservationId,
  bookId,
  coverImage,
  username,
  bookName,
  bookCopyId,
  isbn,
  createdDate,
  currentTab,
  beforeImage,
  afterImage,
  onApprove,
  onLoaned,
  onReturn,
}) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewImg, setPreviewImg] = useState(afterImage || "");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ReservationAction | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [snackBar, setSnackBar] = useState({
    open: false,
    msg: "",
    sev: "success" as "success" | "error",
  });

  const [isLoanedComplete, setIsLoanedComplete] = useState(!!beforeImage);
  const [isReturnComplete, setIsReturnComplete] = useState(!!afterImage);

  React.useEffect(() => {
    setIsLoanedComplete(!!beforeImage);
    setIsReturnComplete(!!afterImage);
  }, [beforeImage, afterImage]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setPreviewImg(URL.createObjectURL(file));
    }
  };

  const openConfirmDialog = (action: ReservationAction) => {
    if (!uploadedFile) {
      setSnackBar({
        open: true,
        msg: `Please upload the '${action === ReservationAction.Loan ? "Before" : "After"}' image.`,
        sev: "error",
      });
      return;
    }
    setConfirmAction(action);
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    if (!uploadedFile || !confirmAction) return;

    try {
      setSubmitting(true);

      const payload =
        confirmAction === ReservationAction.Loan
          ? { reservationId, bookId, beforeImageUrl: uploadedFile }
          : { reservationId, bookId, afterImageUrl: uploadedFile };

      const apiCall =
        confirmAction === ReservationAction.Loan
          ? changeLoanCompletedApi
          : changeStatusCompletedApi;

      const response = await apiCall(payload);

      if (response.isSuccess) {
        setSnackBar({
          open: true,
          msg: `${confirmAction === ReservationAction.Loan ? "Loan" : "Return"} successful.`,
          sev: "success",
        });

        if (confirmAction === ReservationAction.Loan) {
          setIsLoanedComplete(true);
          onLoaned?.();
        } else {
          setIsReturnComplete(true);
          onReturn?.();
        }
      } else {
        throw new Error(response.message);
      }
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Action failed.";
      setSnackBar({ open: true, msg, sev: "error" });
    } finally {
      setSubmitting(false);
      setConfirmOpen(false);
      setConfirmAction(null);
    }
  };

  const handleApproveClick = async () => {
    try {
      setSubmitting(true);
      const response = await changeStatusLoanedApi({ reservationId, bookId });

      if (response.isSuccess) {
        setSnackBar({
          open: true,
          msg: `Reservation for "${bookName}" approved.`,
          sev: "success",
        });
        onApprove?.();
      } else {
        throw new Error(response.message);
      }
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Approval failed.";
      setSnackBar({ open: true, msg, sev: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setConfirmAction(null);
  };

  const isActionEnabled =
    currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned
      ? Boolean(uploadedFile)
      : true;

  const dialogTitle = confirmAction === ReservationAction.Loan ? "Confirm Loan" : "Confirm Return";
  const dialogMessage =
    confirmAction === ReservationAction.Loan
      ? `Are you sure you want to loan "${bookName}"?`
      : `Are you sure you want to return "${bookName}"?`;


  return (
    <>
      <Box className="reservation-card">
        <img src={coverImage} alt={bookName} className="reservation-card-image" />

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
            <Typography className="reservation-value">{createdDate}</Typography>
          </Box>

          {(currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned) && (
            <Box className="reservation-info-pair">
              <Typography className="reservation-label">Book Copy ID:</Typography>
              <Typography className="reservation-value">{bookCopyId ?? "N/A"}</Typography>
            </Box>
          )}

        </Box>

        {(currentTab === ReservationStatus.Loaned || currentTab === ReservationStatus.Returned) && (
          <Box className="reservation-upload">
            {!previewImg ? (
              !(currentTab === ReservationStatus.Loaned && isLoanedComplete) &&
              !(currentTab === ReservationStatus.Returned && isReturnComplete) && (
                <Button variant="contained" component="label" className="upload-btn">
                  Upload Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    ref={fileRef}
                    onChange={handleImageChange}
                    disabled={
                      (currentTab === ReservationStatus.Loaned && isLoanedComplete) ||
                      (currentTab === ReservationStatus.Returned && isReturnComplete)
                    }
                  />
                </Button>
              )
            ) : (
              <Box
                className={`preview-container ${(currentTab === ReservationStatus.Loaned && isLoanedComplete) ||
                  (currentTab === ReservationStatus.Returned && isReturnComplete)
                  ? "disabled-upload"
                  : ""
                  }`}
                onClick={() => {
                  const isDisabled =
                    (currentTab === ReservationStatus.Loaned && isLoanedComplete) ||
                    (currentTab === ReservationStatus.Returned && isReturnComplete);
                  if (!isDisabled) fileRef.current?.click();
                }}
              >
                <img
                  src={previewImg}
                  alt="Uploaded Preview"
                  className="reservation-card-image preview-image"
                />
                {((currentTab === ReservationStatus.Loaned && !isLoanedComplete) ||
                  (currentTab === ReservationStatus.Returned && !isReturnComplete)) && (
                    <Box className="preview-overlay">Change Image</Box>
                  )}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleImageChange}
                  disabled={
                    (currentTab === ReservationStatus.Loaned && isLoanedComplete) ||
                    (currentTab === ReservationStatus.Returned && isReturnComplete)
                  }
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
                onClick={() =>
                  setSnackBar({ open: true, msg: `${bookName} rejected!`, sev: "error" })
                }
                className="reject-btn"
              >
                Reject
              </Button>
            </>
          )}

          {currentTab === ReservationStatus.Approved && (
            <Button
              variant="contained"
              onClick={handleApproveClick}
              className="approve-btn"
              disabled={submitting}
            >
              {submitting ? "Processing..." : "Approve"}
            </Button>
          )}

          {currentTab === ReservationStatus.Loaned && (
            isLoanedComplete ? (
              <Button variant="contained" disabled className="completed-btn">
                Loaned
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => openConfirmDialog(ReservationAction.Loan)}
                className="approve-btn"
                disabled={!isActionEnabled || submitting}
              >
                {submitting ? "Processing..." : "Loan"}
              </Button>
            )
          )}

          {currentTab === ReservationStatus.Returned && (
            isReturnComplete ? (
              <Button variant="contained" disabled className="completed-btn">
                Returned
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => openConfirmDialog(ReservationAction.Return)}
                className="approve-btn"
                disabled={!isActionEnabled || submitting}
              >
                {submitting ? "Processing..." : "Return"}
              </Button>
            )
          )}
        </Box>
      </Box>

      <ConfirmDialog
        open={confirmOpen}
        title={dialogTitle}
        message={dialogMessage}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="Yes"
        cancelText="No"
      />

      <Snackbar
        open={snackBar.open}
        autoHideDuration={4000}
        onClose={() => setSnackBar({ ...snackBar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          severity={snackBar.sev}
          onClose={() => setSnackBar({ ...snackBar, open: false })}
        >
          {snackBar.msg}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ReservationCard;
