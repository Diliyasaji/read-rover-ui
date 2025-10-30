import React, { useEffect, useMemo, useState } from "react";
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
  ConfirmKind,
} from "../../../../types/adminTypes";
import {
  addCopiesByAdmin,
  getAvailableCount,
} from "../../../../services/adminService";
import "./AddCopiesDialog.css";
import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";
import LoadingState from "../../../../../../components/common/LoadingState";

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
  const [snack, setSnack] = useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({
    open: false,
    msg: "",
    sev: "success",
  });

  const [fetchingCount, setFetchingCount] = useState(false);
  const [availableCount, setAvailableCount] = useState<number>(0);
  const [loadingComponent, setLoadingComponent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmKind, setConfirmKind] = useState<ConfirmKind>(null);

  const [input, setInput] = useState<string>("");
  const [inputErr, setInputErr] = useState<string>("");

  useEffect(() => {
    if (!open || !bookId) return;
    setInput("");
    setInputErr("");
    (async () => {
      setFetchingCount(true);
      try {
        const n = await getAvailableCount(bookId);
        setAvailableCount(n ?? 0);
      } finally {
        setFetchingCount(false);
      }
    })();
  }, [open, bookId]);

  const isValidNumber = (value: string): boolean => {
    return value === "" || /^\d+$/.test(value);
  };

  const validate = (value: string): string => {
    if (value === "") {
      return "Number of copies is required";
    }

    if (!isValidNumber(value)) {
      return "Only numbers are allowed";
    }

    const num = parseInt(value, 10);

    if (isNaN(num)) {
      return "Please enter a valid number";
    }

    if (num < 1) {
      return "Number must be at least 1";
    }

    if (num > 20) {
      return "Number cannot exceed 20";
    }

    return "";
  };

  const onInputChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    let value = e.target.value;

    value = value.replace(/\D/g, "");

    if (value.length > 1 && value.startsWith("0")) {
      value = value.replace(/^0+/, "");
    }

    setInput(value);

    const error = validate(value);
    setInputErr(error);
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if (
      [8, 9, 27, 13, 46].includes(e.keyCode) ||
      (e.ctrlKey === true && [65, 67, 86, 88, 90].includes(e.keyCode)) ||
      (e.keyCode >= 35 && e.keyCode <= 40)
    ) {
      return;
    }

    if (
      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
      (e.keyCode < 96 || e.keyCode > 105)
    ) {
      e.preventDefault();
    }
  };

  const parsed = useMemo(
    () => (isValidNumber(input) && input !== "" ? parseInt(input, 10) : NaN),
    [input]
  );

  const afterAdding = useMemo(
    () => (Number.isFinite(parsed) ? parsed : 0) + (availableCount ?? 0),
    [parsed, availableCount]
  );

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const err = validate(input);
    setInputErr(err);

    if (err) {
      setSnack({ open: true, msg: err, sev: "warning" });
      return;
    }

    if (isNaN(parsed) || parsed < 1 || parsed > 20) {
      setSnack({
        open: true,
        msg: "Please enter a valid number between 1 and 20",
        sev: "warning",
      });
      return;
    }

    setConfirmOpen(true);
    setConfirmKind("add");
  };

  const confirmAddCopies = async () => {
    try {
      setLoading(true);
      const payload: AddCopiesRequest = { addCopies: parsed as number };
      const result = await addCopiesByAdmin(bookId, payload);

      if (result?.isSuccess && result?.data) {
        setSnack({
          open: true,
          msg: result.data.message || `Added ${result.data.addedCount} copies`,
          sev: "success",
        });
        onAdded?.(result.data);
        setConfirmOpen(false);
        setTimeout(() => onClose(), 250);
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

  const handleConfirmAction = async () => {
    setConfirmOpen(false);

    if (confirmKind === "cancel") {
      onClose();
      return;
    }

    if (confirmKind === "add") {
      try {
        setLoadingComponent(true);
        await confirmAddCopies();
      } catch (error) {
        console.error("Error while adding copies:", error);
      } finally {
        setLoadingComponent(false);
      }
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

  const safeCount = Number.isFinite(parsed) ? parsed : 0;
  const copyLabel = safeCount === 1 ? "copy" : "copies";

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
            mb={1.5}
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
              Total Copies: <strong>{afterAdding}</strong>
            </Typography>
          </Box>

          <form onSubmit={handleSubmit} id="add-copies-form">
            <Grid container spacing={1.5}>
              <Grid size={12}>
                <TextField
                  label="Number of Copies"
                  type="text"
                  inputMode="numeric"
                  required
                  value={input}
                  onChange={onInputChange}
                  onKeyDown={onKeyDown}
                  fullWidth
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                    min: 1,
                    max: 20,
                  }}
                  error={!!inputErr}
                  helperText={inputErr || "Enter a number between 1 and 20"}
                  placeholder="1"
                  autoFocus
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
              <Button
                variant="contained"
                type="submit"
                disabled={
                  loading ||
                  !!inputErr ||
                  input === "" ||
                  isNaN(parsed) ||
                  parsed < 1 ||
                  parsed > 20
                }
              >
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
            ? `You are about to add ${safeCount} ${copyLabel}.`
            : "Are you sure you want to cancel? All entered data will be lost."
        }
        confirmText={confirmKind === "add" ? "Add" : "Yes"}
        cancelText="No"
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmOpen(false)}
      />
      <LoadingState loading={loadingComponent} />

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
