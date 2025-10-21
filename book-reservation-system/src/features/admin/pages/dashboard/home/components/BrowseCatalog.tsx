import React, { useEffect, useState } from "react";
import { Box, Paper, CircularProgress, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../redux/store";
import { getSidebarWidth } from "../../../../../../components/layout/sidebarAdmin/SidebarAdmin";
import "../../home/components/BrowseCatalog.css";
import {
  Book,
  BooksResponse,
  BrowseCatalogProps,
} from "../../../../types/adminTypes";
import BookGrid from "./BookGrid";
import BookDialog from "./BookDialog";
import BookPagination from "./BookPagination";
import Loader from "./Loader";
import { browseKeywordSearch, getAllBooks } from "../../../../services/adminService";

const BrowseCatalog: React.FC<BrowseCatalogProps> = ({
  sidebarOpen,
  searchQuery,
  filters,
}) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [booksData, setBooksData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const { authors, category } = filters;
        let data;
        if (authors) {
          data = await browseKeywordSearch({
            author: searchQuery,
            page,
          });
        }
        else if (category !== null) {
          data = await browseKeywordSearch({
            category,
            page,
          });
        }
        else if (searchQuery && searchQuery.trim() !== "") {
          data = await browseKeywordSearch({
            keyword: searchQuery,
            page,
          });
        }
        else {
          data = await getAllBooks({ page, size: 18 });
        }
        setBooksData(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [page, searchQuery, filters]);

  return (
    <>
      <Box
        component="main"
        className="homeMain"
        sx={{
          transition: "margin-left 0.3s",
          marginLeft:
            user.role === "Admin" && !isMobile
              ? `${getSidebarWidth(sidebarOpen)}px`
              : "0px",
        }}
      >
        <Paper className="homePaper">
          {loading ? (
            <Loader />
          ) : !booksData?.books.length ? (
            <Box className="bookGrid" sx={{ textAlign: "center", mt: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No matching results found.
              </Typography>
            </Box>
          ) : (
            <>
              <BookPagination
                totalPages={booksData.totalPages}
                page={page}
                setPage={setPage}
              />
              <BookGrid
                books={booksData.books}
                onBookClick={setSelectedBook}
              />
              <BookPagination
                totalPages={booksData.totalPages}
                page={page}
                setPage={setPage}
              />
            </>
          )}
        </Paper>
      </Box>
      {selectedBook && <BookDialog book={selectedBook} onClose={() => setSelectedBook(null)} />}
    </>
  );
};

export default BrowseCatalog;
