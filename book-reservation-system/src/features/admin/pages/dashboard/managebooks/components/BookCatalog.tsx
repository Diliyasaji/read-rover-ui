// BookCatalog.tsx — drop-in
import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  Card,
  CircularProgress,
  Pagination,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import UpdateBookDialog from "../../managebooks/components/UpdateBookDialog";
import "./BookCatalog.css";

import {
  BookCard,
  BooksResponse,
  UpdateBookRequest,
  BookCategory,
} from "../../../../types/adminTypes";
import { categoryToLabel } from "../../../../types/adminTypes";

import { keywordSearch } from "../../../../folder/adminService";
import { getBooks, updateBookByAdmin } from "../../../../services/adminService";

const FALLBACK_IMG =
  "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg";
const PAGE_SIZE = 12;

const labelToId: Record<string, number> = Object.fromEntries(
  Object.entries(categoryToLabel).map(([id, label]) => [label, Number(id)])
);
const slug = (s: unknown) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const labelSlugToId: Record<string, number> = Object.fromEntries(
  Object.entries(categoryToLabel).map(([id, label]) => [
    slug(label),
    Number(id),
  ])
);
const enumNameToId: Record<string, number> = Object.fromEntries(
  Object.keys(BookCategory)
    .filter((k) => isNaN(Number(k)))
    .map((name) => [name, (BookCategory as any)[name] as number])
);
const categoryToId = (val: unknown): number => {
  if (typeof val === "number" && val >= 1) return val;
  const raw = String(val ?? "");
  return (
    labelToId[raw] ??
    enumNameToId[raw] ??
    labelSlugToId[slug(raw)] ??
    BookCategory.Fiction
  );
};

type FormState = {
  Isbn: string;
  title: string;
  author: string;
  description: string;
  category: number | string;
  coverImageUrl?: string;
};

const BookCatalog: React.FC = () => {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Edit dialog
  const [selected, setSelected] = useState<BookCard | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // Card menu
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [menuBook, setMenuBook] = useState<BookCard | null>(null);
  const menuOpen = Boolean(menuAnchorEl);

  const [form, setForm] = useState<FormState>({
    Isbn: "",
    title: "",
    author: "",
    description: "",
    category: 1,
    coverImageUrl: "",
  });
  const setField = (key: keyof FormState, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const closeEditDialog = () => {
    setEditOpen(false);
    setSelected(null);
  };

  const load = useCallback(
    async (p = page, search?: string) => {
      try {
        setLoading(true);
        setErrorMsg(null);

        let resp: any;
        const kw = (search ?? "").trim();

        if (kw) {
          resp = await keywordSearch({ keyword: kw, page: p, size: PAGE_SIZE });
        } else {
          resp = await getBooks(p, PAGE_SIZE);
        }

        const dataLayer = resp?.data?.data ?? resp?.data ?? resp;
        if (!dataLayer || !Array.isArray(dataLayer.books)) {
          throw new Error("Unexpected response shape: missing books[]");
        }

        setData(dataLayer as BooksResponse);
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

  const openMenu = (e: React.MouseEvent<HTMLElement>, b: BookCard) => {
    e.stopPropagation();
    setMenuAnchorEl(e.currentTarget);
    setMenuBook(b);
  };
  const closeMenu = () => setMenuAnchorEl(null);

  const onEditFromMenu = () => {
    if (!menuBook) return;

    const rawCategory =
      (menuBook as any).categoryId ??
      (menuBook as any).category ??
      BookCategory.Fiction;
    const categoryId = categoryToId(rawCategory);

    setSelected(menuBook);
    setForm({
      Isbn: (menuBook as any).isbn ?? (menuBook as any).Isbn ?? "",
      title: (menuBook as any).title ?? "",
      author: (menuBook as any).author ?? "",
      description: (menuBook as any).description ?? "",
      category: categoryId,
      coverImageUrl:
        (menuBook as any).coverImageUrl &&
        (menuBook as any).coverImageUrl !== "string"
          ? (menuBook as any).coverImageUrl
          : "",
    });

    setEditOpen(true);
    closeMenu();
  };

  // Disabled this sprint
  const onUpdateCopiesFromMenu = () => {
    closeMenu();
  };
  const onDeleteFromMenu = () => {
    closeMenu();
  };

  const submitUpdate = async () => {
    if (!selected) return;

    const payload: UpdateBookRequest = {
      Isbn: String(form.Isbn ?? "").trim(),
      title: String(form.title ?? "").trim(),
      author: String(form.author ?? "").trim(),
      description: String(form.description ?? ""),
      category:
        typeof form.category === "string"
          ? Number(form.category)
          : (form.category as number),
      coverImageUrl: form.coverImageUrl?.trim() || undefined,
    };

    await updateBookByAdmin((selected as any).id, payload);
    await load(page);
    closeEditDialog();
  };

  return (
    <Box component="section" className="book-main">
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : errorMsg ? (
        <Alert severity="error" sx={{ maxWidth: 900, mx: "auto", mt: 3 }}>
          {errorMsg}
        </Alert>
      ) : (
        <>
          <Grid
            className="bookGrid"
            container
            spacing={{ lg: 5, md: 4, sm: 3, xs: 2 }}
            columns={{ xs: 6, sm: 8, md: 12 }}
            mt={2}
          >
            {(data?.books ?? []).map((b) => {
              const url = (b as any).coverImageUrl as string | undefined;
              const img =
                url &&
                (url.startsWith("http://books.google.com") ||
                  url.startsWith(
                    "https://bookreservationsystemsa.blob.core.windows.net"
                  ))
                  ? url
                  : FALLBACK_IMG;

              return (
                <Grid key={(b as any).id}>
                  <Card className="bookCard" sx={{ position: "relative" }}>
                    <Box className="bookImageContainer">
                      <img
                        src={img}
                        alt={(b as any).title}
                        className="bookImage"
                        loading="lazy"
                      />

                      <div className="bookImageOverlay">
                        <IconButton
                          aria-label="more options"
                          onClick={(e) => openMenu(e, b)}
                          className="bookMenuBtn"
                          disableRipple
                        >
                          <MoreVertIcon className="bookMenuIcon" />
                        </IconButton>
                      </div>
                    </Box>

                    <div className="bookCardContent">
                      <div className="titleText">{(b as any).title}</div>
                      <div className="authorText" color="text.secondary">
                        {(b as any).author}
                      </div>
                      <div className="categoryText" color="text.secondary">
                        {(b as any).category}
                      </div>
                    </div>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Box className="paginationContainer">
            <Pagination
              className="pagination"
              count={data?.totalPages ?? 0}
              page={data?.currentPage ?? page}
              onChange={(_, v) => setPage(v)}
              color="primary"
            />
          </Box>
        </>
      )}

      {/* Actions menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={menuOpen}
        onClose={closeMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{ className: "bookMenuPaper" }}
        MenuListProps={{ className: "bookMenuList" }}
      >
        <MenuItem className="bookMenuItem" onClick={onEditFromMenu}>
          Edit book details
        </MenuItem>

        <MenuItem className="bookMenuItem" disabled>
          Update Copies
        </MenuItem>

        <MenuItem
          className="bookMenuItem danger"
          disabled
          onClick={onDeleteFromMenu}
        >
          Delete book
        </MenuItem>
      </Menu>

      {/* Edit Dialog */}
      <Dialog
        open={editOpen}
        onClose={closeEditDialog}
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
            onClose={closeEditDialog}
            onSubmit={submitUpdate}
            onUpdated={() => load(page)}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default BookCatalog;
