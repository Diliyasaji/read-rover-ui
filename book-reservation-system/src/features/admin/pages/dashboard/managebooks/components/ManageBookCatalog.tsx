import { useCallback, useEffect, useState } from "react";
import BookCatalog from "../../../../../../components/common/BookCatalog";
import {
  BookDetails,
  BooksResponse,
  pageSize,
} from "../../../../types/adminTypes";
import { Alert, Box, CircularProgress } from "@mui/material";
import UpdateBookDialog from "./UpdateBookDialog";
import { getBooks, keywordSearch } from "../../../../services/adminService";

const ManageBookCatalog = () => {
  const [page, setPage] = useState<number>(1);
  const [booksData, setBooksData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Edit dialog
  const [selectedBookDetails, setSelectedBookDetails] =
    useState<BookDetails | null>(null);

  const closeEditDialog = () => {
    setSelectedBookDetails(null);
  };

  const onSubmit = () => {};
  const onUpdated = () => {};
  const load = useCallback(
    async (p = page, search?: string) => {
      try {
        setLoading(true);
        setErrorMsg(null);

        let resp: any;
        const kw = (search ?? "").trim();

        if (kw) {
          resp = await keywordSearch({ keyword: kw, page: p, size: pageSize });
        } else {
          resp = await getBooks(p, pageSize);
        }

        const dataLayer = resp?.data?.data ?? resp?.data ?? resp;
        if (!dataLayer || !Array.isArray(dataLayer.books)) {
          throw new Error("Unexpected response shape: missing books[]");
        }

        setBooksData(dataLayer as BooksResponse);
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
  }, [page]);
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
          {booksData && (
            <BookCatalog booksData={booksData} page={page} setPage={setPage} isAdminAccess={true}/>
          )}
        </>
      )}
      {/* <Menu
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
      </Menu> */}

      {/* Edit Dialog */}
      <UpdateBookDialog
        closeEditDialog={closeEditDialog}
        onSubmit={onSubmit}
        onUpdated={onUpdated}
      />
    </Box>
  );
};
export default ManageBookCatalog;
