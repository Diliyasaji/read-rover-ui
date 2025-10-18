import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Snackbar,
  Alert,
  Stack,
  Grid,
  DialogContent,
  Dialog,
  DialogTitle,
  CircularProgress,
  Typography,
  Box,
} from "@mui/material";
import {
  Severity,
  AddBookCopiesResponse,
  AddCopiesRequest,
} from "../../../../types/adminTypes";
import {
  addCopiesByAdmin,
  getAvailableCount,
} from "../../../../services/adminService";
import "./AddCopiesDialog.css";
import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";

type ConfirmKind = "add" | "cancel" | null;

const AddCopiesDialog = ({
  open,
  bookId,
  bookTitle,
  onAdded,
  onClose,
}: {
  open: boolean;
  bookId: number;
  bookTitle?: string;
  onAdded?: (res: AddBookCopiesResponse) => void;
  onClose: () => void;
}) => {
  const [count, setCount] = useState<number>(1);
  const [snack, setSnack] = useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({ open: false, msg: "", sev: "success" });
  const [fetchingCount, setFetchingCount] = useState(false);
  const [availableCount, setAvailableCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmKind, setConfirmKind] = useState<ConfirmKind>(null);

  useEffect(() => {
    if (!open || !bookId) return;
    setCount(1);
    (async () => {
      setFetchingCount(true);
      try {
        const n = await getAvailableCount(bookId);
        setAvailableCount(n);
      } finally {
        setFetchingCount(false);
      }
    })();
  }, [open, bookId]);

  const afterAdding = Math.max(
    0,
    (availableCount ?? 0) + (Number.isFinite(count) ? Number(count) : 0)
  );

  const openConfirm = (kind: ConfirmKind) => {
    setConfirmKind(kind);
    setConfirmOpen(true);
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const copiesToAdd = Number(count);
    if (!Number.isInteger(copiesToAdd) || copiesToAdd <= 0) {
      setSnack({ open: true, msg: "Enter a whole number > 0", sev: "warning" });
      return;
    }
    openConfirm("add");
  };

  const confirmAddCopies = async () => {
    try {
      setLoading(true);
      const payload: AddCopiesRequest = { addCopies: Number(count) };
      const result = await addCopiesByAdmin(bookId, payload);

      if (result?.isSuccess && result?.data) {
        setSnack({
          open: true,
          msg: result.data.message || `Added ${result.data.addedCount} copies`,
          sev: "success",
        });
        onAdded?.(result.data);
        setConfirmOpen(false);
        setTimeout(() => onClose(), 300);
      } else {
        setSnack({
          open: true,
          msg: result?.message || "Failed to add copies",
          sev: "error",
        });
      }
    } catch (err: any) {
      setSnack({
        open: true,
        msg:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to add copies",
        sev: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmAction = () => {
    if (confirmKind === "add") return void confirmAddCopies();
    if (confirmKind === "cancel") {
      setConfirmOpen(false);
      onClose();
    }
  };

  const handleDialogClose = (
    _e: object,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    if (reason === "backdropClick") return;
    if (loading) return;
    onClose();
  };

  return (
    <>
      <Dialog
        className="addCopiesDialog"
        open={open}
        onClose={handleDialogClose}
        disableEscapeKeyDown
        fullWidth
        maxWidth="xs"
        slotProps={{ backdrop: { className: "addCopiesDialogBackdrop" } }}
      >
        <DialogTitle className="addCopiesDialogTitle">
          Add copies {bookTitle ? `— ${bookTitle}` : ""}
        </DialogTitle>
        <DialogContent dividers className="addCopiesDialogContent">
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={1}
          >
            <Typography variant="body1">
              Currently available:{" "}
              {fetchingCount ? (
                <CircularProgress size={16} sx={{ ml: 1 }} />
              ) : (
                <strong>{availableCount}</strong>
              )}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              After adding: <strong>{afterAdding}</strong>
            </Typography>
          </Box>

          <form onSubmit={handleSubmit} id="add-copies-form">
            <Grid container spacing={1}>
              <Grid size={12}>
                <TextField
                  label="Add Copies"
                  type="number"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  fullWidth
                  inputProps={{ min: 1, step: 1 }}
                />
              </Grid>
            </Grid>

            <Stack
              direction="row"
              justifyContent="flex-end"
              spacing={1.5}
              sx={{ mt: 3 }}
            >
              <Button
                variant="outlined"
                type="button"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button variant="contained" type="submit" disabled={loading}>
                {loading ? <CircularProgress size={20} /> : "Add"}
              </Button>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        title={confirmKind === "add" ? "Add copies?" : "Discard changes?"}
        message={
          confirmKind === "add"
            ? `You are about to add ${count} copy(ies).`
            : "Are you sure you want to cancel? All entered data will be lost."
        }
        confirmText={confirmKind === "add" ? "Add" : "Yes"}
        cancelText="No"
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmOpen(false)}
      />

      <Snackbar
        open={snack.open}
        autoHideDuration={3500}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
      >
        <Alert
          severity={snack.sev}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        >
          {snack.msg}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddCopiesDialog;
