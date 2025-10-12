import React, { useCallback, useEffect, useState } from "react";

import { Alert, Box, CircularProgress, Menu, MenuItem } from "@mui/material";

import BookCatalog from "../../../../../../components/common/BookCatalog";

import UpdateBookDialog from "./UpdateBookDialog";

import {
  Book,
  BooksResponse,
  pageSize,
  UpdateBookRequest,
  toCategoryId,
} from "../../../../types/adminTypes";

import {
  getBooks,
  keywordSearch,
  updateBookByAdmin,
} from "../../../../services/adminService";

import "../../home/Home.css";

import "./../ManageBooks.css";

const MENU_ANCHOR_ORIGIN = { vertical: "bottom", horizontal: "right" } as const;

const MENU_TRANSFORM_ORIGIN = { vertical: "top", horizontal: "right" } as const;

const ManageBookCatalog: React.FC = () => {
  const [page, setPage] = useState<number>(1);

  const [booksData, setBooksData] = useState<BooksResponse | null>(null);

  const [loading, setLoading] = useState<boolean>(true);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);

  const [menuBook, setMenuBook] = useState<Book | null>(null);

  const [editOpen, setEditOpen] = useState<boolean>(false);

  const [editInitial, setEditInitial] = useState<UpdateBookRequest | undefined>(
    undefined
  );

  const selectedBook = menuBook;

  const isMenuOpen = Boolean(menuAnchorEl);

  const closeEditDialog = useCallback(() => {
    setEditOpen(false);
  }, []);

  const loadBooks = useCallback(
    async (currentPage = page, searchQuery?: string) => {
      try {
        setLoading(true);

        setErrorMsg(null);

        const trimmedQuery = (searchQuery ?? "").trim();

        const response = trimmedQuery
          ? await keywordSearch(trimmedQuery, currentPage, pageSize)
          : await getBooks(currentPage, pageSize);

        const dataLayer = response?.data?.data ?? response?.data ?? response;

        if (!dataLayer || !Array.isArray(dataLayer.books)) {
          throw new Error("Invalid response format: missing books array");
        }

        setBooksData(dataLayer as BooksResponse);
      } catch (error: any) {
        const errorMessage =
          typeof error?.response?.data === "string"
            ? error.response.data
            : error?.response?.data?.message ||
              error?.message ||
              "Failed to load books";

        setErrorMsg(errorMessage);

        setBooksData(null);
      } finally {
        setLoading(false);
      }
    },

    [page]
  );

  useEffect(() => {
    loadBooks(page);
  }, [page, loadBooks]);

  const handleOpenMenu = useCallback((anchorEl: HTMLElement, book: Book) => {
    setMenuAnchorEl(anchorEl);

    setMenuBook(book);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuAnchorEl(null);

    setMenuBook(null);
  }, []);

  const handleEditFromMenu = useCallback(() => {
    if (!selectedBook) return;

    const initialFormData: UpdateBookRequest = {
      Isbn: (selectedBook as any).isbn ?? (selectedBook as any).Isbn ?? "",

      title: selectedBook.title ?? "",

      author: selectedBook.author ?? "",

      description: (selectedBook as any).description ?? "",

      category: toCategoryId((selectedBook as any).category),

      coverImageUrl:
        (selectedBook as any).coverImageUrl &&
        (selectedBook as any).coverImageUrl !== "string"
          ? (selectedBook as any).coverImageUrl
          : "",
    };

    setEditInitial(initialFormData);

    setEditOpen(true);

    handleCloseMenu();
  }, [selectedBook, handleCloseMenu]);

  const handleSubmitUpdate = useCallback(
    async (form: UpdateBookRequest) => {
      if (!selectedBook) return;

      try {
        await updateBookByAdmin((selectedBook as any).id, form);

        await loadBooks(page);
      } catch (error) {
        console.error("Failed to update book:", error);
      }
    },
    [selectedBook, loadBooks, page]
  );

  const handleBookUpdated = useCallback(() => {
    setEditOpen(false);

    setEditInitial(undefined);
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (errorMsg) {
      return (
        <Alert severity="error" sx={{ maxWidth: 900, mx: "auto", mt: 3 }}>
          {errorMsg}
        </Alert>
      );
    }

    if (!booksData) {
      return null;
    }

    return (
      <BookCatalog
        booksData={booksData}
        page={page}
        setPage={setPage}
        isAdminAccess
        onOpenMenu={handleOpenMenu}
      />
    );
  };

  return (
    <Box component="section" className="bookMain">
      {renderContent()}
      <Menu
        anchorEl={menuAnchorEl}
        open={isMenuOpen}
        onClose={handleCloseMenu}
        anchorOrigin={MENU_ANCHOR_ORIGIN}
        transformOrigin={MENU_TRANSFORM_ORIGIN}
        PaperProps={{ className: "bookMenuPaper" }}
        MenuListProps={{ className: "bookMenuList" }}
      >
        <MenuItem className="bookMenuItem" onClick={handleEditFromMenu}>
          Edit book details
        </MenuItem>
        <MenuItem className="bookMenuItem" disabled>
          Update Copies
        </MenuItem>
        <MenuItem className="bookMenuItem danger" disabled>
          Delete book
        </MenuItem>
      </Menu>
      <UpdateBookDialog
        open={editOpen}
        closeEditDialog={closeEditDialog}
        onSubmit={handleSubmitUpdate}
        onUpdated={handleBookUpdated}
        initialForm={editInitial}
      />
    </Box>
  );
};

export default ManageBookCatalog;
