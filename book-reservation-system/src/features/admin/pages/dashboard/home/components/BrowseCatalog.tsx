import React, { useEffect, useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../../../../../redux/store";
import {
  setBooksData,
  setLoading,
  setError,
  generatePageKey,
} from "../slice/bookSlice";
import "../../home/components/BrowseCatalog.css";
import {
  browseKeywordSearch,
  getAllBooks,
} from "../../../../services/adminService";
import BookGrid from "./BookGrid";
import BookDialog from "./BookDialog";
import BookPagination from "./BookPagination";
import Loader from "./Loader";
import { UserRole } from "../../../../../../constants/role";
import { mapRoleToEnum } from "../../../../../../utils/roleMapper";
import { BrowseCatalogProps, Book , BooksResponse} from "../../../../types/adminTypes";
import { getSidebarWidth } from "../../../../../../Global.Helper";


const BrowseCatalog: React.FC<BrowseCatalogProps> = ({
  sidebarOpen,
  searchQuery,
  filters,
}) => {

  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const { books, loading } = useSelector((state: RootState) => state.books);

  const [page, setPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [currentBooks, setCurrentBooks] = useState<BooksResponse | null>(null);

  const { authors, category } = filters;
  const bookResponse = generatePageKey({ page, searchQuery, authors, category });
  const booksData = bookResponse ? books[bookResponse] : null;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    setPage(1);
  }, [searchQuery, authors, category]);
  useEffect(() => {
    const fetchBooks = async () => {
      if (booksData && bookResponse) {
        setCurrentBooks(booksData);
        return;
      }

      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        let data;
        const commonParams = { page, size: 18, category };
        if (authors && searchQuery.trim()) {
          data = await browseKeywordSearch({
            author: searchQuery.trim(),
            ...commonParams,
          });
        } else if (searchQuery.trim()) {
          data = await browseKeywordSearch({
            keyword: searchQuery.trim(),
            ...commonParams,
          });
        } else if (category !== null) {
          data = await browseKeywordSearch(commonParams);
        } else {
          data = await getAllBooks({ page, size: 18 });
        }

        if (bookResponse) {
          dispatch(setBooksData({ key: bookResponse, data: data.data }));
        }

        setCurrentBooks(data.data);
      } catch (error) {
        dispatch(setError("Failed to fetch books"));
        console.error(error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchBooks();
  }, [page, searchQuery, authors, category]);

  return (
    <>
      <Box
        component="main"
        className="homeMain"
        sx={{
          transition: "margin-left 0.3s",
          marginLeft:
            user != null && mapRoleToEnum(user.role) === UserRole.Admin  && !isMobile
              ? `${getSidebarWidth(sidebarOpen)}px`
              : "0px",
        }}
      >
        <Paper className="homePaper">
          {loading && !currentBooks ? (
            <Loader />
          ) : !currentBooks?.books?.length ? (
            <Box className="bookGrid" sx={{ textAlign: "center", mt: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No matching results found.
              </Typography>
            </Box>
          ) : (
            <>
              <BookPagination
                totalPages={currentBooks.totalPages}
                page={page}
                setPage={setPage}
              />
              <BookGrid books={currentBooks.books} onBookClick={setSelectedBook} />
              <BookPagination
                totalPages={currentBooks.totalPages}
                page={page}
                setPage={setPage}
              />
            </>
          )}
        </Paper>
      </Box>
      {selectedBook && (
        <BookDialog book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </>
  );
};

export default BrowseCatalog;