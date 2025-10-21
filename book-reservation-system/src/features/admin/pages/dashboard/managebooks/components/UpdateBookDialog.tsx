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
  MenuItem,
} from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import UploadIcon from "@mui/icons-material/CloudUpload";
import { uploadBookCover } from "../../../../services/adminService";
import { getCoverSrc } from "../../../../../../shared/constants/constant";
import {
  Severity,
  UpdateBookRequest,
  BookCategory,
  categoryToLabel,
} from "../../../../types/adminTypes";
import { toCategoryId } from "../../../../types/adminTypes";
import "./UpdateBookDialog.css";
import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";

const UpdateBookDialog = ({
  open,
  closeEditDialog,
  onSubmit,
  onUpdated,
  initialForm,
  bookId,
}: {
  open: boolean;
  closeEditDialog: () => void;
  onSubmit: (payload: UpdateBookRequest) => Promise<void> | void;
  onUpdated?: () => void;
  initialForm?: Partial<UpdateBookRequest>;
  bookId: number;
}) => {
  const [snackBar, setSnackBar] = useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({
    open: false,
    msg: "",
    sev: "success",
  });

  const [form, setForm] = useState<UpdateBookRequest>({
    Isbn: "",
    title: "",
    author: "",
    description: "",
    category: 1,
    coverImageUrl: "",
  });

  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const categoryOptions = Object.entries(categoryToLabel).map(
    ([id, label]) => ({
      id: Number(id) as BookCategory,
      label,
    })
  );

  useEffect(() => {
    if (!open) return;
    setForm({
      Isbn: initialForm?.Isbn ?? "",
      title: initialForm?.title ?? "",
      author: initialForm?.author ?? "",
      description: initialForm?.description ?? "",
      category: toCategoryId(initialForm?.category as unknown),
      coverImageUrl: initialForm?.coverImageUrl ?? "",
    });
    setPreviewUrl(getCoverSrc(initialForm?.coverImageUrl || ""));
  }, [open, initialForm]);

  const setField = (key: keyof UpdateBookRequest, val: unknown) =>
    setForm((p) => ({ ...p, [key]: val as any }));

  const handleFilePick: React.ChangeEventHandler<HTMLInputElement> = async (
    e
  ) => {
    const inputEl = e.currentTarget;
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      setSnackBar({ open: true, msg: "Only PNG/JPG allowed", sev: "warning" });
      inputEl.value = "";
      return;
    }
    if (!bookId || bookId <= 0) {
      setSnackBar({
        open: true,
        msg: "Missing book id to upload cover",
        sev: "error",
      });
      inputEl.value = "";
      return;
    }

    try {
      setUploading(true);
      const uploadedUrl = await uploadBookCover(bookId, file);
      setPreviewUrl(getCoverSrc(uploadedUrl));
      setForm((prev) => ({ ...prev, coverImageUrl: uploadedUrl }));
      setSnackBar({ open: true, msg: "Cover uploaded", sev: "success" });
    } catch (err: any) {
      const msg = err?.response?.data || err?.message || "Upload failed";
      setSnackBar({ open: true, msg, sev: "error" });
    } finally {
      setUploading(false);
      inputEl.value = "";
    }
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setConfirmOpen(true);
  };

  const reallySubmit = async () => {
    try {
      setSubmitting(true);
      const payload: UpdateBookRequest = {
        Isbn: String(form.Isbn ?? "").trim(),
        title: String(form.title ?? "").trim(),
        author: String(form.author ?? "").trim(),
        description: String(form.description ?? ""),
        category: toCategoryId(form.category),
        coverImageUrl: form.coverImageUrl?.trim() || undefined,
      };
      await onSubmit(payload);
      setConfirmOpen(false);
      setSubmitting(false);
      setSnackBar({
        open: true,
        msg: "Book updated successfully",
        sev: "success",
      });
      onUpdated?.();
    } catch (err: any) {
      setSubmitting(false);
      const msg =
        err?.response?.data || err?.message || "Failed to update book";
      setSnackBar({ open: true, msg, sev: "error" });
    }
  };

  const handleDialogClose = (
    _e: object,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    if (reason === "backdropClick") return;
    closeEditDialog();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleDialogClose}
        disableEscapeKeyDown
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
            <Grid
              container
              spacing={2}
              columns={{ xs: 6, md: 12 }}
              alignItems="flex-start"
            >
              <Grid size={{ xs: 6, md: 4 }}>
                <div className="coverColumn">
                  <div className="coverPreviewLg">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Cover preview"
                        className="coverImgLg"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            getCoverSrc("");
                        }}
                      />
                    ) : (
                      <ImageIcon className="coverIconLg" />
                    )}
                  </div>
                </div>
              </Grid>

              <Grid size={{ xs: 6, md: 8 }}>
                <Grid container spacing={1}>
                  <Grid size={12} paddingTop={2}>
                    <TextField
                      label="ISBN"
                      required
                      value={form.Isbn}
                      fullWidth
                      InputProps={{ readOnly: true }}
                    />
                  </Grid>
                  <Grid size={12}>
                    <TextField
                      label="Author"
                      required
                      value={form.author}
                      onChange={(e) => setField("author", e.target.value)}
                      fullWidth
                    />
                  </Grid>
                  <Grid size={12}>
                    <TextField
                      className="selectCategoryMenu"
                      select
                      label="Category"
                      required
                      value={form.category}
                      onChange={(e) =>
                        setField("category", Number(e.target.value))
                      }
                      fullWidth
                      SelectProps={{
                        MenuProps: {
                          PaperProps: { className: "categoryMenuPaper" },
                        },
                      }}
                    >
                      {categoryOptions.map((opt) => (
                        <MenuItem
                          key={opt.id}
                          value={opt.id}
                          className="categoryMenu"
                        >
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<UploadIcon />}
                    className="uploadBtnWide"
                    disabled={uploading || !bookId}
                  >
                    {uploading ? "Uploading…" : "Upload image"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      hidden
                      onChange={handleFilePick}
                    />
                  </Button>
                </Grid>
              </Grid>

              <Grid size={12}>
                <TextField
                  label="Title"
                  size="small"
                  required
                  value={form.title}
                  onChange={(e) => setField("title", e.target.value)}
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
                  minRows={4}
                />
              </Grid>
            </Grid>

            <Stack
              direction="row"
              justifyContent="flex-end"
              spacing={1.5}
              className="actionsRow"
            >
              <Button
                variant="outlined"
                type="button"
                onClick={closeEditDialog}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button variant="contained" type="submit" disabled={submitting}>
                Update
              </Button>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>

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

      <ConfirmDialog
        open={confirmOpen}
        title="Save changes?"
        message="This will update the book details."
        confirmText="Update"
        cancelText="Cancel"
        onConfirm={reallySubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};

export default UpdateBookDialog;
