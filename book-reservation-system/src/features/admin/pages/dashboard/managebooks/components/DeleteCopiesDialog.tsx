import React, { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Stack,
  Snackbar,
  Alert,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  FormControlLabel,
  Pagination,
  CircularProgress,
} from "@mui/material";
import {
  getCopiesForBook,
  deleteCopiesByAdmin,
} from "../../../../services/adminService";
import {
  GetCopiesResponse,
  pageSize,
  Severity,
} from "../../../../types/adminTypes";
import "./DeleteCopiesDialog.css";
import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";
import { formatToLocalTime } from "../../../../../../utils/dateUtils";
import LoadingState from "../../../../../../components/common/LoadingState";

const DeleteCopiesDialog = ({
  open,
  bookId,
  bookTitle,
  onClose,
  onDeleted,
}: {
  open: boolean;
  bookId: number;
  bookTitle?: string;
  onClose: () => void;
  onDeleted?: (deleteCount: number) => void;
}) => {
  const [page, setPage] = useState(1);
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [copies, setCopies] = useState<GetCopiesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [eligibility, setEligibility] = useState<Record<string, boolean>>({});

  const [selected, setSelected] = useState<Record<string, true>>({});
  const selectedIds = useMemo(() => Object.keys(selected), [selected]);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loadingComponent, setLoadingComponent] = useState(false);
  const [snack, setSnack] = useState<{
    open: boolean;
    msg: string;
    sev: Severity;
  }>({ open: false, msg: "", sev: "success" });

  const totalPages = copies ? Math.ceil(copies.totalItems / copies.size) : 0;
  const pageItems = copies?.items ?? [];
  const selectableIds = useMemo(
    () =>
      pageItems
        .filter((i) => i.isAvailable && !i.isDeleted)
        .map((i) => i.bookCopyId),
    [pageItems]
  );
  const deletableSelectedIds = useMemo(
    () => selectedIds.filter((id) => eligibility[id]),
    [selectedIds, eligibility]
  );
  const delCount = deletableSelectedIds.length;
  const copyLabel = delCount === 1 ? "copy" : "copies";
  const pageAllChecked =
    selectableIds.length > 0 && selectableIds.every((id) => selected[id]);
  const pageSomeChecked = selectableIds.some((id) => selected[id]);

  const loadCopiesPage = async () => {
    if (!open || !bookId) return;
    try {
      setLoading(true);
      setError(null);
      const res = await getCopiesForBook(
        bookId,
        page,
        pageSize,
        onlyAvailable,
        false
      );
      if (res?.isSuccess && res?.data) {
        setCopies(res.data);
        const deletableOnThisPageById: Record<string, boolean> = {};
        for (const it of res.data.items ?? []) {
          deletableOnThisPageById[it.bookCopyId] = !!(
            it.isAvailable && !it.isDeleted
          );
        }
        setEligibility((prev) => ({ ...prev, ...deletableOnThisPageById }));
      } else {
        setCopies(null);
        setError(res?.message || "Failed to load copies");
      }
    } catch (e: any) {
      setError(e?.message || "Failed to load copies");
      setCopies(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      setPage(1);
      setSelected({});
      setEligibility({});
    }
  }, [open, onlyAvailable]);

  useEffect(() => {
    loadCopiesPage();
  }, [open, page, onlyAvailable]);

  const toggleOne = (id: string) =>
    setSelected((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });

  const togglePage = () => {
    const allChecked = pageAllChecked;
    setSelected((prev) => {
      const next = { ...prev };
      for (const id of selectableIds) {
        if (allChecked) delete next[id];
        else next[id] = true;
      }
      return next;
    });
  };

  const deleteSelected = async () => {
    setConfirmOpen(false);
    setLoadingComponent(true); 

    try {
      if (delCount === 0) {
        setSnack({
          open: true,
          msg: "Nothing deletable was selected.",
          sev: "info",
        });
        return;
      }

      const res = await deleteCopiesByAdmin(bookId, deletableSelectedIds);

      if (res?.isSuccess && res?.data) {
        const msg =
          res.data.deleted === 1
            ? "1 copy deleted"
            : `${res.data.deleted} copies deleted`;
        setSnack({ open: true, msg, sev: "success" });

        onDeleted?.(res.data.deleted);
        setSelected({});
        await loadCopiesPage();

        if ((res.data.notDeletedIds ?? []).length > 0) {
          setSnack({
            open: true,
            msg: `Some copies could not be deleted: ${res.data.notDeletedIds.join(", ")}`,
            sev: "info",
          });
        }
      } else {
        setSnack({
          open: true,
          msg: res?.message || "Delete failed",
          sev: "error",
        });
      }
    } catch (e: any) {
      setSnack({
        open: true,
        msg: e?.message || "Delete failed",
        sev: "error",
      });
    } finally {
      setLoadingComponent(false); 
      setDeleting(false);
    }
  };

  const openDeleteConfirmation = () => {
    if (selectedIds.length === 0) {
      setSnack({
        open: true,
        msg: "Select at least one copy to delete.",
        sev: "warning",
      });
      return;
    }
    const notDeletable = selectedIds.filter((id) => !eligibility[id]);
    if (notDeletable.length > 0) {
      setSnack({
        open: true,
        msg: `Some selected copies cannot be deleted: ${notDeletable.join(", ")}`,
        sev: "warning",
      });
    }
    setConfirmOpen(true);
  };

  const handleDialogClose = (
    _e: object,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    if (reason === "backdropClick") return;
    if (deleting) return;
    onClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleDialogClose}
        disableEscapeKeyDown
        fullWidth
        maxWidth="sm"
        className="deleteCopiesDialog"
        PaperProps={{ className: "deleteCopiesDialogPaper" }}
        slotProps={{ backdrop: { className: "deleteCopiesDialogBackdrop" } }}
      >
        <DialogTitle className="deleteCopiesDialogTitle">
          Delete copies {bookTitle ? `— ${bookTitle}` : ""}
        </DialogTitle>

        <DialogContent dividers className="deleteCopiesDialogContent">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={onlyAvailable}
                  onChange={(_, c) => setOnlyAvailable(c)}
                />
              }
              label="Show only available"
            />
            <Typography variant="body2" color="text.secondary">
              Selected: <strong>{selectedIds.length}</strong>
            </Typography>
          </Box>

          <Box
            sx={{
              border: (t) => `1px solid ${t.palette.divider}`,
              borderRadius: 1,
              mb: 2,
              minHeight: 220,
            }}
          >
            {loading ? (
              <Box display="flex" justifyContent="center" py={4}>
                <CircularProgress size={22} />
              </Box>
            ) : error ? (
              <Alert severity="error" sx={{ m: 2 }}>
                {error}
              </Alert>
            ) : (
              <>
                <List dense disablePadding>
                  {pageItems.map((item, idx) => (
                    <React.Fragment key={item.id}>
                      <ListItem
                        secondaryAction={
                          <Typography variant="caption" color="text.secondary">
                            {item.isDeleted
                              ? "deleted"
                              : item.isAvailable
                                ? "available"
                                : "unavailable"}
                          </Typography>
                        }
                      >
                        <ListItemIcon>
                          <Checkbox
                            edge="start"
                            checked={!!selected[item.bookCopyId]}
                            onChange={() => toggleOne(item.bookCopyId)}
                            disabled={item.isDeleted || !item.isAvailable}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primaryTypographyProps={{ fontFamily: "monospace" }}
                          primary={item.bookCopyId}
                          secondary={
                            item.createdDate
                              ? formatToLocalTime(item.createdDate)
                              : undefined
                          }
                        />
                      </ListItem>
                      {idx < pageItems.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  ))}
                  {pageItems.length === 0 && (
                    <Box p={2}>
                      <Typography variant="body2" color="text.secondary">
                        No copies to display.
                      </Typography>
                    </Box>
                  )}
                </List>

                <Divider />

                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  px={1.5}
                  py={1}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        indeterminate={pageSomeChecked && !pageAllChecked}
                        checked={pageAllChecked}
                        onChange={togglePage}
                      />
                    }
                    label="Select all on this page"
                  />

                  {totalPages > 1 && (
                    <Pagination
                      size="small"
                      page={page}
                      count={totalPages}
                      onChange={(_, p) => setPage(p)}
                    />
                  )}
                </Box>
              </>
            )}
          </Box>

          <Stack direction="row" justifyContent="flex-end" spacing={1.5}>
            <Button variant="outlined" onClick={onClose} disabled={deleting}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={openDeleteConfirmation}
              disabled={deleting || selectedIds.length === 0}
            >
              {deleting ? <CircularProgress size={18} /> : "Delete selected"}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete selected copies?"
        message={
          <>
            This will delete <b>{delCount}</b> selected {copyLabel}. You can’t
            undo this.
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={deleteSelected}
        onCancel={() => setConfirmOpen(false)}
      />
      <LoadingState loading={loadingComponent} />

      <Snackbar
        open={snack.open}
        autoHideDuration={3200}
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

export default DeleteCopiesDialog;
