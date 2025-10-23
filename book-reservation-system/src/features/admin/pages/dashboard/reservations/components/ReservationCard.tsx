import { useState, useRef, useEffect } from "react";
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

import {
  ReservationAction,
  ReservationCardProps,
  ReservationStatus,
  PendingStatus,
} from "../../../../types/reservationTypes";
import {
  changeStatusApproveToLoanedApi,
  changeStatusLoanedToReturnedApi,
  changeStatusReturnedToCompletedApi,
  changeStatusRejectedApi,
} from "../../../../services/reservationService";

import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";
import { useDispatch } from "react-redux";
import {
  backupCoverImg,
  blobUrl,
  googleUrl,
} from "../../../../../../shared/constants/constant";
import { AppDispatch } from "../../../../../../redux/store";

const ReservationCard: React.FC<ReservationCardProps> = ({
  reservationId,
  bookId,
  coverImage,
  username,
  lastName,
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
  const [previewImg, setPreviewImg] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ReservationAction | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [snackBar, setSnackBar] = useState({
    open: false,
    msg: "",
    sev: "success" as "success" | "error",
  });

  const [isApprovedComplete, setIsApprovedComplete] = useState(!!beforeImage);
  const [isLoanedComplete, setIsLoanedComplete] = useState(!!afterImage);
  const [pendingStatus, setPendingStatus] = useState<PendingStatus>(PendingStatus.None);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    setIsApprovedComplete(!!beforeImage);
    setIsLoanedComplete(!!afterImage);

    if (currentTab === ReservationStatus.Approved && beforeImage) {
      setPreviewImg(beforeImage);
    } else if (currentTab === ReservationStatus.Loaned && afterImage) {
      setPreviewImg(afterImage);
    }
  }, [beforeImage, afterImage, currentTab]);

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
      let response;

      if (confirmAction === ReservationAction.Loan) {
        const payload = { reservationId, bookId, beforeImageUrl: uploadedFile };
        response = await changeStatusLoanedToReturnedApi(payload);

        if (response.isSuccess) {
          setSnackBar({
            open: true,
            msg: "Before image uploaded successfully.",
            sev: "success",
          });
          setIsApprovedComplete(true);
          onApprove?.();
        }
      } else if (confirmAction === ReservationAction.Return) {
        const payload = { reservationId, bookId, afterImageUrl: uploadedFile };
        response = await changeStatusReturnedToCompletedApi(payload);

        if (response.isSuccess) {
          setSnackBar({
            open: true,
            msg: "After image uploaded successfully.",
            sev: "success",
          });
          setIsLoanedComplete(true);
          onLoaned?.();
        }
      }

      if (!response?.isSuccess) throw new Error(response?.message || "Action failed");
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Action failed.";
      setSnackBar({ open: true, msg, sev: "error" });
    } finally {
      setSubmitting(false);
      setConfirmOpen(false);
      setConfirmAction(null);
    }
  };

  const handleAccept = async () => {
    try {
      setSubmitting(true);
      const payload = { reservationId, bookId };
      const response = await changeStatusApproveToLoanedApi(payload);

      if (response.isSuccess) {
        setSnackBar({
          open: true,
          msg: `"${bookName}" accepted successfully.`,
          sev: "success",
        });
        setPendingStatus(PendingStatus.Accepted);
        onApprove?.();
      } else {
        throw new Error(response.message);
      }
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Accept failed.";
      setSnackBar({ open: true, msg, sev: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReject = async () => {
    try {
      setSubmitting(true);
      const response = await changeStatusRejectedApi({ reservationId, bookId });

      if (response.isSuccess) {
        setSnackBar({
          open: true,
          msg: `"${bookName}" rejected.`,
          sev: "success",
        });
        setPendingStatus(PendingStatus.Rejected);
      } else {
        throw new Error(response.message);
      }
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Reject failed.";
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
    currentTab === ReservationStatus.Approved || currentTab === ReservationStatus.Loaned
      ? Boolean(uploadedFile)
      : true;

  const dialogTitle = "Confirm Upload";
  const dialogMessage =
    confirmAction === ReservationAction.Loan
      ? `Are you sure you want to upload the before image for "${bookName}"?`
      : `Are you sure you want to upload the after image for "${bookName}"?`;
  return (
    <>
      <Box className="reservationCard">
        <img
          src={
            coverImage &&
            (coverImage.startsWith(googleUrl) || coverImage.startsWith(blobUrl))
              ? coverImage
              : backupCoverImg
          }
          alt="Book cover"
          className="reservationCardImage"
        />

      <Box className="reservationInfo">
  <Typography className="reservationLabel">Name:</Typography>
  <Typography className="reservationValue">{username} {lastName}</Typography>
</Box>

<Box className="reservationInfo">
  <Typography className="reservationLabel">Book Title:</Typography>
  <Typography className="reservationValue">{bookName}</Typography>
</Box>

<Box className="reservationInfo">
  <Typography className="reservationLabel">ISBN:</Typography>
  <Typography className="reservationValue">{isbn}</Typography>
</Box>

<Box className="reservationInfo">
  <Typography className="reservationLabel">Date:</Typography>
  <Typography className="reservationValue">{createdDate}</Typography>
</Box>

<Box className="reservationInfo">
  <Typography className="reservationLabel">Copy ID:</Typography>
  <Typography className="reservationValue">{bookCopyId ?? "N/A"}</Typography>
</Box>

        {(currentTab === ReservationStatus.Approved ||
          currentTab === ReservationStatus.Loaned) && (
          <Box className="reservationUpload">
            {!previewImg ? (
              !(currentTab === ReservationStatus.Approved && isApprovedComplete) &&
              !(currentTab === ReservationStatus.Loaned && isLoanedComplete) && (
                <Button
                  variant="contained"
                  component="label"
                  className="uploadBtn"
                >
                  Upload {currentTab === ReservationStatus.Approved ? "Before" : "After"} Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    ref={fileRef}
                    onChange={handleImageChange}
                    disabled={
                      (currentTab === ReservationStatus.Approved && isApprovedComplete) ||
                      (currentTab === ReservationStatus.Loaned && isLoanedComplete)
                    }
                  />
                </Button>
              )
            ) : (
              <Box
                className={`previewContainer ${
                  (currentTab === ReservationStatus.Approved && isApprovedComplete) ||
                  (currentTab === ReservationStatus.Loaned && isLoanedComplete)
                    ? "disabledUpload"
                    : ""
                }`}
                onClick={() => {
                  const isDisabled =
                    (currentTab === ReservationStatus.Approved && isApprovedComplete) ||
                    (currentTab === ReservationStatus.Loaned && isLoanedComplete);
                  if (!isDisabled) fileRef.current?.click();
                }}
              >
                <img
                  src={previewImg}
                  alt="Uploaded Preview"
                  className="previewImage"
                />
                {((currentTab === ReservationStatus.Approved && !isApprovedComplete) ||
                  (currentTab === ReservationStatus.Loaned && !isLoanedComplete)) && (
                  <Box className="previewOverlay">Change Image</Box>
                )}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleImageChange}
                  disabled={
                    (currentTab === ReservationStatus.Approved && isApprovedComplete) ||
                    (currentTab === ReservationStatus.Loaned && isLoanedComplete)
                  }
                />
              </Box>
            )}
          </Box>
        )}

        <Box className="reservationCardActions">
          {currentTab === ReservationStatus.Pending && (
            <>
              <Button
                variant="contained"
                startIcon={<CheckIcon />}
                onClick={handleAccept}
                className="approveBtn"
                disabled={submitting || pendingStatus !== PendingStatus.None}
              >
                {pendingStatus === PendingStatus.Accepted ? "Accepted" : "Accept"}
              </Button>
              <Button
                variant="outlined"
                startIcon={<CloseIcon />}
                onClick={handleReject}
                className="rejectBtn"
                disabled={submitting || pendingStatus !== PendingStatus.None}
              >
                {pendingStatus === PendingStatus.Rejected ? "Rejected" : "Reject"}
              </Button>
            </>
          )}

          {currentTab === ReservationStatus.Approved && (
            isApprovedComplete ? (
              <Button variant="contained" disabled className="completedBtn">
                Before Image Uploaded
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => openConfirmDialog(ReservationAction.Loan)}
                className="approveBtn"
                disabled={!isActionEnabled || submitting}
              >
                {submitting ? "Processing..." : "Approve"}
              </Button>
            )
          )}

          {currentTab === ReservationStatus.Loaned && (
            isLoanedComplete ? (
              <Button variant="contained" disabled className="completedBtn">
                After Image Uploaded
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => openConfirmDialog(ReservationAction.Return)}
                className="approveBtn"
                disabled={!isActionEnabled || submitting}
              >
                {submitting ? "Processing..." : "Loan"}
              </Button>
            )
          )}

          {currentTab === ReservationStatus.Completed && (
            <Button variant="contained" disabled className="completedBtn">
              Returned
            </Button>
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
