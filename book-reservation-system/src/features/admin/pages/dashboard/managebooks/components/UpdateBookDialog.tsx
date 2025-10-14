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
} from "@mui/material";
import { Severity, UpdateBookRequest } from "../../../../types/adminTypes";
import { toCategoryId } from "../../../../types/adminTypes";
import "./UpdateBookDialog.css";
const UpdateBookDialog = ({
  open,
  closeEditDialog,
  onSubmit,
  onUpdated,
  initialForm,
}: {
  open: boolean;
  closeEditDialog: () => void;
  onSubmit: (payload: UpdateBookRequest) => Promise<void> | void;
  onUpdated?: () => void;
  initialForm?: Partial<UpdateBookRequest>;
}) => {
  const [snackBar, setSnackBar] = React.useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({ open: false, msg: "", sev: "success" });

  const [form, setForm] = useState<UpdateBookRequest>({
    Isbn: "",
    title: "",
    author: "",
    description: "",
    category: 1,
    coverImageUrl: "",
  });

  useEffect(() => {
    if (!open) return;
    setForm({
      Isbn: initialForm?.Isbn ?? "",
      title: initialForm?.title ?? "",
      author: initialForm?.author ?? "",
      description: initialForm?.description ?? "",
      category:
        typeof initialForm?.category === "number"
          ? initialForm.category
          : 1,
      coverImageUrl: initialForm?.coverImageUrl ?? "",
    });
  }, [open, initialForm]);

  const setField = (key: keyof UpdateBookRequest, val: unknown) =>
    setForm((p) => ({ ...p, [key]: val as any }));

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    const payload: UpdateBookRequest = {
      Isbn: String(form.Isbn ?? "").trim(),
      title: String(form.title ?? "").trim(),
      author: String(form.author ?? "").trim(),
      description: String(form.description ?? ""),
      category: toCategoryId(form.category),
      coverImageUrl: form.coverImageUrl?.trim() || undefined,
    };
    try {
      await onSubmit(payload);
      setSnackBar({ open: true, msg: "Book updated successfully", sev: "success" });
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
      open={open}
      onClose={closeEditDialog}
      fullWidth
      maxWidth="sm"
      className="edit-book-dialog"
      PaperProps={{ className: "edit-book-dialog-paper" }}
      slotProps={{ backdrop: { className: "edit-book-dialog-backdrop" } }}
    >
      <DialogTitle className="edit-book-dialog-title">Edit Book</DialogTitle>
      <DialogContent dividers className="edit-book-dialog-content">
        <form className="updateBookForm" id="edit-book-form" onSubmit={handleSubmit}>
          <Grid container spacing={1}>
            <Grid size={12}>
              <TextField label="ISBN" value={form.Isbn} fullWidth InputProps={{ readOnly: true }} />
            </Grid>
            <Grid size={12}>
              <TextField label="Title" value={form.title} onChange={(e) => setField("title", e.target.value)} fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField label="Author" value={form.author} onChange={(e) => setField("author", e.target.value)} fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField label="Description" value={form.description} onChange={(e) => setField("description", e.target.value)} fullWidth multiline minRows={3} />
            </Grid>
            <Grid size={12}>
              <TextField
                label="Category Id"
                type="number"
                value={form.category}
                onChange={(e) => setField("category", Number(e.target.value))}
                fullWidth
                inputProps={{ min: 1, max: 8, step: 1 }}
              />
            </Grid>
            <Grid size={12}>
              <TextField label="Cover Image URL" value={form.coverImageUrl || ""} onChange={(e) => setField("coverImageUrl", e.target.value)} fullWidth />
            </Grid>
          </Grid>
          <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ mt: 3 }}>
            <Button variant="outlined" type="button" onClick={closeEditDialog}>Cancel</Button>
            <Button variant="contained" type="submit">Update</Button>
          </Stack>
          <Snackbar open={snackBar.open} autoHideDuration={3500} onClose={() => setSnackBar((s) => ({ ...s, open: false }))}>
            <Alert severity={snackBar.sev} onClose={() => setSnackBar((s) => ({ ...s, open: false }))} sx={{ width: "100%" }}>
              {snackBar.msg}
            </Alert>
          </Snackbar>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateBookDialog;
