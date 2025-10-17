import { useCallback, useEffect, useState } from "react";
import { Alert, Box, CircularProgress, Menu, MenuItem } from "@mui/material";
import BookCatalog from "../../../../../../components/common/BookCatalog";
import {
  Book,
  BooksResponse,
  pageSize,
  UpdateBookRequest,
  toCategoryId,
  AddBookCopiesResponse,
} from "../../../../types/adminTypes";
import {
  getBooks,
  keywordSearch,
  updateBookByAdmin,
} from "../../../../services/adminService";
import UpdateBookDialog from "./UpdateBookDialog";
import AddCopiesDialog from "./AddCopiesDialog";
import "../../home/Home.css";
import "./../ManageBooks.css";
import DeleteCopiesDialog from "./DeleteCopiesDialog";

const ManageBookCatalog = () => {
  const [page, setPage] = useState<number>(1);
  const [booksData, setBooksData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [menuBook, setMenuBook] = useState<Book | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [editInitial, setEditInitial] = useState<UpdateBookRequest | undefined>(
    undefined
  );

  const [addOpen, setAddOpen] = useState(false);
  const [selectedBookForAdd, setselectedBookForAdd] = useState<Book | null>(null);

  const [selectedBookForDelete, setselectedBookForDelete] = useState<Book | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const selected = menuBook;

  const closeEditDialog = () => {
    setEditOpen(false);
  };

  const onAddCopiesFromMenu = () => {
    if (!selected) return;
    setselectedBookForAdd(selected);
    setAddOpen(true);
    closeMenu();
  };

  const onDeleteCopiesFromMenu = () => {
    if (!selected) return;
    setselectedBookForDelete(selected);
    setDeleteOpen(true);
    closeMenu();
  };

  const adjustAvailableCount = (bookId: number, delta: number) => {
    setBooksData((prev) =>
      !prev
        ? prev
        : {
            ...prev,
            books: prev.books.map((b) =>
              b.id === bookId
                ? {
                    ...b,
                    availableCount: Math.max(
                      0,
                      (b.availableCount ?? 0) + delta
                    ),
                  }
                : b
            ),
          }
    );
  };

  const applyCoverLocally = (bookId: number, url: string) => {
    setBooksData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        books: prev.books.map((b) =>
          b.id === bookId ? { ...b, coverImageUrl: url } : b
        ),
      };
    });
  };

  const onAddedFromDialog = (res: AddBookCopiesResponse) => {
    if (selectedBookForAdd) {
      adjustAvailableCount(selectedBookForAdd.id, res.addedCount ?? 0);
    }
    setAddOpen(false);
  };
  const onDeleted = (deletedCount: number) => {
    adjustAvailableCount(selectedBookForDelete!.id, -deletedCount);
    setDeleteOpen(false);
  };

  const load = useCallback(
    async (p = page, search?: string) => {
      try {
        setLoading(true);
        setErrorMsg(null);
        let resp: any;
        const keyword = (search ?? "").trim();
        if (keyword) {
          resp = await keywordSearch(keyword, p, pageSize);
        } else {
          resp = await getBooks(p, pageSize);
        }
        const booksResponse = resp?.data?.data ?? resp?.data ?? resp;
        if (!booksResponse || !Array.isArray(booksResponse.books)) {
          throw new Error("Unexpected response shape: missing books[]");
        }
        setBooksData(booksResponse as BooksResponse);
      } catch (err: any) {
        const msg =
          typeof err?.response?.data === "string"
            ? err.response.data
            : err?.response?.data?.message ||
              err?.message ||
              "Failed to load books";
        setErrorMsg(msg);
        setBooksData(null);
      } finally {
        setLoading(false);
      }
    },
    [page]
  );

  useEffect(() => {
    load(page);
  }, [page, load]);

  const menuOpen = Boolean(menuAnchorEl);
  const onOpenMenu = (anchorEl: HTMLElement, book: Book) => {
    setMenuAnchorEl(anchorEl);
    setMenuBook(book);
  };
  const closeMenu = () => setMenuAnchorEl(null);

  const onEditFromMenu = () => {
    if (!selected) return;
    const initial: UpdateBookRequest = {
      Isbn: (selected as any).isbn ?? (selected as any).Isbn ?? "",
      title: selected.title ?? "",
      author: selected.author ?? "",
      description: (selected as any).description ?? "",
      category: toCategoryId((selected as any).category),
      coverImageUrl:
        (selected as any).coverImageUrl &&
        (selected as any).coverImageUrl !== "string"
          ? (selected as any).coverImageUrl
          : "",
    };
    setEditInitial(initial);
    setEditOpen(true);
    closeMenu();
  };

  const submitUpdate = async (form: UpdateBookRequest) => {
    if (!selected) return;
    await updateBookByAdmin((selected as any).id, form);
    await load(page);
  };

  const onUpdated = useCallback(() => {
    setEditOpen(false);
    setEditInitial(undefined);
  }, []);

  return (
    <Box className="manageBookContainer">
      <Box component="main" className="manageBookMain">
        <Box component="section" className="bookMain">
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
              {booksData && (
                <BookCatalog
                  booksData={booksData}
                  page={page}
                  setPage={setPage}
                  isAdminAccess
                  onOpenMenu={onOpenMenu}
                />
              )}
            </>
          )}
        </Box>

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
          <MenuItem className="bookMenuItem" onClick={onAddCopiesFromMenu}>
            Update Copies
          </MenuItem>
          <MenuItem
            className="bookMenuItem danger"
            onClick={onDeleteCopiesFromMenu}
          >
            Delete book
          </MenuItem>
        </Menu>

        <UpdateBookDialog
          open={editOpen}
          closeEditDialog={() => setEditOpen(false)}
          onSubmit={submitUpdate}
          onUpdated={onUpdated}
          initialForm={editInitial}
          bookId={selected?.id ?? 0}
          onCoverUploaded={(url) =>
            selected && applyCoverLocally(selected.id, url)
          }
        />
        <AddCopiesDialog
          open={addOpen}
          bookId={selectedBookForAdd?.id ?? 0}
          bookTitle={selectedBookForAdd?.title}
          onClose={() => setAddOpen(false)}
          onAdded={onAddedFromDialog}
        />
        <DeleteCopiesDialog
          open={deleteOpen}
          bookId={selectedBookForDelete?.id ?? 0}
          bookTitle={selectedBookForDelete?.title}
          onClose={() => setDeleteOpen(false)}
          onDeleted={onDeleted}
        />
      </Box>
    </Box>
  );
};

export default ManageBookCatalog;
