import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  CircularProgress,
  Pagination,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
} from "@mui/material";
import { axiosInstance } from "../../../../../../service/interceptor/Interceptor";
import UpdateBookDialog from "../../managebooks/components/UpdateBookDialog";
import "./BookCatalog.css";
import type {
  BookCard,
  BookPage,
  UpdateBookRequest,
} from "../../../../types/adminTypes";

const FALLBACK_IMG = "https://placehold.co/400x560/png?text=No+Cover";

type FormState = {
  Isbn: string;
  title: string;
  author: string;
  description: string;
  category: number | string;
  addCopies?: number | string;
  removeCopies?: number | string;
  coverImageUrl?: string;
};

const BookCatalog: React.FC = () => {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<BookPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selected, setSelected] = useState<BookCard | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const [form, setForm] = useState<FormState>({
    Isbn: "",
    title: "",
    author: "",
    description: "",
    category: 1,
    addCopies: "",
    removeCopies: "",
    coverImageUrl: "",
  });

  const setField = (key: keyof FormState, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const closeDialog = () => {
    setEditOpen(false);
    setSelected(null);
  };

  const load = useCallback(
    async (p = page) => {
      try {
        setLoading(true);
        setErrorMsg(null);

        const res = await axiosInstance.get<BookPage>("/Book/all", {
          params: { page: p, size: 12 },
        });

        const body = res.data as any;
        const pageData =
          body && typeof body === "object" && body.data && body.data.books
            ? body.data
            : body;
        if (!pageData || !Array.isArray(pageData.books)) {
          throw new Error("Unexpected response shape");
        }
        setData(pageData);
      } catch (err: any) {
        const msg =
          typeof err?.response?.data === "string"
            ? err.response.data
            : err?.response?.data?.message ||
              err?.message ||
              "Failed to load books";
        setErrorMsg(msg);
        setData(null);
      } finally {
        setLoading(false);
      }
    },
    [page]
  );

  useEffect(() => {
    void load(page);
  }, [page, load]);

  const onCardClick = (b: BookCard) => {
    setSelected(b);
    setForm({
      Isbn: b.isbn ?? "",
      title: b.title ?? "",
      author: b.author ?? "",
      description: b.description ?? "",
      category: (b as any).categoryId ?? 1,
      addCopies: "",
      removeCopies: "",
      coverImageUrl:
        b.coverImageUrl && b.coverImageUrl !== "string" ? b.coverImageUrl : "",
    });
    setEditOpen(true);
  };

  const submitUpdate = async () => {
    if (!selected) return;

    const payload: UpdateBookRequest = {
      Isbn: form.Isbn,
      title: form.title,
      author: form.author,
      description: form.description,
      category:
        typeof form.category === "string"
          ? Number(form.category)
          : form.category,
      addCopies:
        form.addCopies === "" || form.addCopies === undefined
          ? undefined
          : Number(form.addCopies),
      removeCopies:
        form.removeCopies === "" || form.removeCopies === undefined
          ? undefined
          : Number(form.removeCopies),
      coverImageUrl: form.coverImageUrl?.trim() || undefined,
      noOfCopies: 0,
    };

    await axiosInstance.put(`/Book/${selected.id}`, payload);

    await load(page);
    closeDialog();
  };

  return (
    <Box component="main" className="book-main">
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : errorMsg ? (
        <Alert severity="error" sx={{ maxWidth: 900, mx: "auto, mt:3" }}>
          {errorMsg}
        </Alert>
      ) : (
        <>
          <Grid
            container
            spacing={2}
            columns={{ xs: 4, sm: 8, md: 20 }}
            className="bc-grid"
            display="flex"
            justifyContent="center"
          >
            {(data?.books ?? []).map((b) => {
              const img =
                b.coverImageUrl && b.coverImageUrl !== "string"
                  ? b.coverImageUrl
                  : FALLBACK_IMG;
              return (
                <Grid key={b.id} size={{ xs: 4, sm: 4, md: 4 }}>
                  <Card className="bc-card">
                    <CardActionArea onClick={() => onCardClick(b)}>
                      <CardMedia
                        component="img"
                        height="160"
                        image={img}
                        alt={b.title}
                        className="bc-card-img"
                        loading="lazy"
                      />
                      <CardContent className="bc-card-body">
                        <Typography
                          variant="h6"
                          noWrap
                          className="bc-card-title"
                        >
                          {b.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          noWrap
                        >
                          {b.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {b.category}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Pagination
              count={data?.totalPages ?? 0}
              page={data?.currentPage ?? page}
              onChange={(_, v) => setPage(v)}
              color="primary"
            />
          </Box>
        </>
      )}

      <Dialog
        open={editOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
        className="edit-book-dialog"
        PaperProps={{ className: "edit-book-dialog-paper" }}
        slotProps={{ backdrop: { className: "edit-book-dialog-backdrop" } }}
      >
        <DialogTitle className="edit-book-dialog-title">Edit Book</DialogTitle>
        <DialogContent dividers className="edit-book-dialog-content">
          <UpdateBookDialog
            form={form}
            set={setField}
            onClose={closeDialog}
            onSubmit={submitUpdate}
            onUpdated={() => load(page)}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default BookCatalog;
