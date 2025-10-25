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
  changeStatusRejectedApi,
  changeStatusCancelApi,
  changeStatusLoanedToCompletedApi,
  changeStatusPendingToApproveApi,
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
  decisionDate,
  completedDate,
  loanedDate,
  onReturn,
}) => {

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewImg, setPreviewImg] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [isCancelSuccess, setIsCancelSuccess] = useState(false);
  const [submittingCancel, setSubmittingCancel] = useState(false);
  const [submittingLoan, setSubmittingLoan] = useState(false);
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
  console.log(decisionDate, 'decisionDate');
  useEffect(() => {
    setIsApprovedComplete(!!beforeImage);
    setIsLoanedComplete(!!afterImage);

    setUploadedFile(null);

    if (currentTab === ReservationStatus.Approved && beforeImage) {
      setPreviewImg(beforeImage);
    } else if (currentTab === ReservationStatus.Loaned && afterImage) {
      setPreviewImg(afterImage);
    } else {
      setPreviewImg("");
    }

    if (fileRef.current) {
      fileRef.current.value = "";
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
        response = await changeStatusApproveToLoanedApi(payload);

        if (response.isSuccess) {
          setSnackBar({
            open: true,
            msg: "Before image uploaded successfully.",
            sev: "success",
          });
          setIsApprovedComplete(true);
          setUploadedFile(null);
          onApprove?.();
        }
      } else if (confirmAction === ReservationAction.Return) {
        const payload = { reservationId, bookId, afterImageUrl: uploadedFile };
        response = await changeStatusLoanedToCompletedApi(payload);

        if (response.isSuccess) {
          setSnackBar({
            open: true,
            msg: "After image uploaded successfully.",
            sev: "success",
          });
          setIsLoanedComplete(true);
          setUploadedFile(null);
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
      const response = await changeStatusPendingToApproveApi(payload);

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

  const handleCancelreq = async () => {
    try {
      setSubmitting(true);
      const response = await changeStatusCancelApi({ reservationId, bookId });

      if (response.isSuccess) {
        setSnackBar({
          open: true,
          msg: `"${bookName}" canceled successfully.`,
          sev: "success",
        });
        setPendingStatus(PendingStatus.Rejected);
        setIsCancelSuccess(true);
      } else {
        throw new Error(response.message);
      }
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Cancel failed.";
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
    <Box>
      <Box className="reservationCardContainer">
        <Box className="bookCoverSection">
          <img
            loading="lazy"
            src={
              coverImage &&
                (coverImage.startsWith(googleUrl) || coverImage.startsWith(blobUrl))
                ? coverImage
                : backupCoverImg
            }
            alt="Book Cover"
            className="bookCoverImage"
          />
        </Box>
        <Box className="bookDetailsSectionMain">
          <Box className="bookDetailsSection">
            <Typography maxWidth={"400px"} className="bookTitle" title={bookName}>{bookName}</Typography>
            <hr className="divider" />
            <Box className="detailRow">
              <Typography className="detailLabel">Borrower</Typography>
              <Typography noWrap className="detailValue" title={`${username} ${lastName}`}>
                {username} {lastName}
              </Typography>
            </Box>

            <Box className="detailRow">
              <Typography className="detailLabel">ISBN</Typography>
              <Typography noWrap className="detailValue" title={isbn}>
                {isbn}
              </Typography>
            </Box>

            {currentTab === ReservationStatus.Pending && (
              <Box className="detailRow">
                <Typography className="detailLabel">Requested Date</Typography>
                <Typography className="detailValue" title={createdDate}>
                  {createdDate}
                </Typography>
              </Box>
            )}
            {currentTab === ReservationStatus.Approved && (
              <Box className="detailRow">
                <Typography className="detailLabel">Approved Date</Typography>
                <Typography className="detailValue" title={decisionDate}>
                  {decisionDate.slice(0, 10)}
                </Typography>
              </Box>
            )}
            {currentTab === ReservationStatus.Loaned && (
              <Box className="detailRow">
                <Typography className="detailLabel">Due Date</Typography>
                <Typography className="detailValue" title={loanedDate}>
                  {loanedDate
                    ? new Date(new Date(loanedDate).getTime() + 30 * 24 * 60 * 60 * 1000) // add 30 days
                      .toISOString()
                      .slice(0, 10) // YYYY-MM-DD
                    : "N/A"}
                </Typography>
              </Box>
            )}
            {completedDate && currentTab === ReservationStatus.Loaned && (
              <Box className="detailRow">
                <Typography className="detailLabel">Returned Date</Typography>
                <Typography className="detailValue" title={completedDate}>
                  {completedDate.slice(0, 10)}
                </Typography>
              </Box>
            )}

            {currentTab !== ReservationStatus.Pending && (
              <Box className="detailRow">
                <Typography className="detailLabel">Copy ID</Typography>

                <Typography noWrap className="detailValue" title={bookCopyId ?? "N/A"}>
                  {bookCopyId ?? "N/A"}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {currentTab === ReservationStatus.Completed && (
          <Box className="completedSection">
            <Box className="completedImages">
              {beforeImage && (
                <Box className="completedImageContainer">
                  <Typography className="imageLabel">Before Image:</Typography>
                  <img loading="lazy" src={beforeImage} alt="Before condition" className="bookCoverImage" />
                </Box>
              )}
              {afterImage && (
                <Box className="completedImageContainer">
                  <Typography className="imageLabel">After Image:</Typography>
                  <img loading="lazy" src={afterImage} alt="After condition" className="bookCoverImage" />
                </Box>
              )}
            </Box>
          </Box>
        )}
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
                    <Typography title={`Upload current condition Image`} noWrap className="buttonUpload" >
                      Upload
                    </Typography>
                    <input
                      type="file"
                      hidden
                      accept="image/jpeg, image/png"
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
                  className={`previewContainer ${(currentTab === ReservationStatus.Approved && isApprovedComplete) ||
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
                    accept="image/jpeg, image/png"
                    ref={fileRef}
                    onChange={handleImageChange}
                    disabled={
                      (currentTab === ReservationStatus.Approved && isApprovedComplete) ||
                      (currentTab === ReservationStatus.Loaned && isLoanedComplete)
                    }
                  />
                </Box>
              )}
              {currentTab === ReservationStatus.Approved && (
                isApprovedComplete ? (
                  <Button variant="contained" disabled className="completedBtn">
                    Before Image Uploaded
                  </Button>
                ) : (
                  <Box className="actionButtonsApprove">
                    <Button
                      variant="contained"
                      onClick={async () => {
                        setSubmittingCancel(true);
                        await handleCancelreq();
                        setSubmittingCancel(false);
                      }}
                      disabled={submittingCancel || isCancelSuccess}
                      className="approveBtn"
                    >
                      {submittingCancel ? "Processing..." : isCancelSuccess ? "Canceled" : "Cancel"}
                    </Button>
                    <Button
                      variant="contained"
                      onClick={async () => {
                        setSubmittingLoan(true);
                        openConfirmDialog(ReservationAction.Loan);
                        setSubmittingLoan(false);
                      }}
                      className="approveBtn"
                      disabled={!isActionEnabled || submittingLoan}
                    >
                      {submittingLoan ? "Processing..." : "Loan"}
                    </Button>
                  </Box>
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
                    {submitting ? "Processing..." : "Return"}
                  </Button>
                )
              )}
            </Box>
          )}

        {currentTab === ReservationStatus.Pending && (
          <Box className="reservationCardActions" >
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
          </Box>
        )}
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
    </Box>
  );
};

export default ReservationCard;