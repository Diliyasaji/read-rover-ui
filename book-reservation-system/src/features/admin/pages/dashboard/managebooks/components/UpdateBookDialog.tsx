import React, { useState } from "react";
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
} from "@mui/material";
import { Severity, UpdateBookRequest } from "../../../../types/adminTypes";

const UpdateBookDialog = ({
  onSubmit,
  onUpdated,
  closeEditDialog,
}: {
  closeEditDialog: () => void;
  onSubmit: () => void;
  onUpdated?: () => void;
}) => {
  const [snackBar, setSnackBar] = React.useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({
    open: false,
    msg: "",
    sev: "success",
  });
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [form, setForm] = useState<UpdateBookRequest>({
    Isbn: "",
    title: "",
    author: "",
    description: "",
    category: 1,
    coverImageUrl: "",
  });
  const setField = (key: keyof UpdateBookRequest, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    try {
      await onSubmit();
      setSnackBar({
        open: true,
        msg: "Book updated successfully",
        sev: "success",
      });
      onUpdated?.();
    } catch (err: any) {
      const msg =
        typeof err?.response?.data === "string"
          ? err.response.data
          : err?.response?.data?.message ||
            err?.message ||
            "Failed to update book";
      setSnackBar({ open: true, msg, sev: "error" });
    }
  };

  return (
    <Dialog
      open={openEditDialog}
      onClose={() => {
        closeEditDialog();
        setOpenEditDialog(false);
      }}
      fullWidth
      maxWidth="sm"
      className="edit-book-dialog"
      PaperProps={{ className: "edit-book-dialog-paper" }}
      slotProps={{ backdrop: { className: "edit-book-dialog-backdrop" } }}
    >
      <DialogTitle className="edit-book-dialog-title">Edit Book</DialogTitle>
      <DialogContent dividers className="edit-book-dialog-content">
        <form
          className="updateBookForm"
          id="edit-book-form"
          onSubmit={handleSubmit}
        >
          <Grid container spacing={1}>
            <Grid size={12}>
              <TextField
                label="ISBN"
                value={form.Isbn}
                fullWidth
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Title"
                value={form.title}
                onChange={(e) => setField("title", e.target.value)}
                fullWidth
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Author"
                value={form.author}
                onChange={(e) => setField("author", e.target.value)}
                fullWidth
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Description"
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                fullWidth
                multiline
                minRows={3}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Category Id"
                type="number"
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
                fullWidth
              />
            </Grid>

            <Grid size={12}>
              <TextField
                label="Cover Image URL"
                value={form.coverImageUrl || ""}
                onChange={(e) => setField("coverImageUrl", e.target.value)}
                fullWidth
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
              onClick={() => {
                closeEditDialog();
                setOpenEditDialog(false);
              }}
            >
              Cancel
            </Button>
            <Button variant="contained" type="submit">
              Update
            </Button>
          </Stack>

          <Snackbar
            open={snackBar.open}
            autoHideDuration={3500}
            onClose={() => setSnackBar((s) => ({ ...s, open: false }))}
          >
            <Alert
              severity={snackBar.sev}
              onClose={() => setSnackBar((s) => ({ ...s, open: false }))}
              sx={{ width: "100%" }}
            >
              {snackBar.msg}
            </Alert>
          </Snackbar>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateBookDialog;
