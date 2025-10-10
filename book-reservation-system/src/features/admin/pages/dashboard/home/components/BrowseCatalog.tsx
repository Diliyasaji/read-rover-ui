import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Pagination,
  Dialog,
  Button,
  Grid,
} from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../redux/store";
import { getSidebarWidth } from "../../../../../../components/layout/sidebarAdmin/SidebarAdmin";
import "../../home/home.css";
import { getAllBooks, keywordSearch } from "../../../../folder/adminService";
import { Book, BookCategory, BooksResponse, BrowseCatalogProps } from "../../../../types/adminTypes";
export const categoryToLabel: Record<BookCategory, string> = {
  [BookCategory.Fiction]: "Fiction",
  [BookCategory.NonFiction]: "Non-Fiction",
  [BookCategory.Science]: "Science",
  [BookCategory.Technology]: "Technology",
  [BookCategory.History]: "History",
  [BookCategory.Biography]: "Biography",
  [BookCategory.Fantasy]: "Fantasy",
  [BookCategory.Mystery]: "Mystery",
};

const BrowseCatalog: React.FC<BrowseCatalogProps> = ({
  sidebarOpen,
  setSidebarOpen,
  searchQuery,
  filters,
}) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [booksData, setBooksData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

 useEffect(() => {
  const fetchBooks = async () => {
    try {
      setLoading(true);
      let data;
      
      const { authors, category } = filters;

      if (authors) {
        data = await keywordSearch({
          author: searchQuery,
          page,
        });
      } 
      else if (category !== null) {
        data = await keywordSearch({
          category,
          page,
        });
      } 
      else if (searchQuery && searchQuery.trim() !== "") {
        data = await keywordSearch({
          keyword: searchQuery,
          page,
        });
      } 
      else {
        data = await getAllBooks(page);
      }

      setBooksData(data.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchBooks();
}, [page, searchQuery, filters]);

  const handleCardClick = (book: Book) => setSelectedBook(book);
  const handleCloseModal = () => setSelectedBook(null);
  return (
    <>
      <Box
        component="main"
        className="homeMain"
        sx={{
          transition: "margin-left 0.3s",
          marginLeft:
            user.role === "Admin"
              ? `${getSidebarWidth(sidebarOpen)}px`
              : "0px",
          padding: 3,
        }}
      >
        <Paper className="homePaper">
          {loading ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Grid
                display="flex"
                justifyContent="center"
                container
                spacing={3}
                columns={{ xs: 4, sm: 8, md: 12 }}
                mt={2}
              >
                {booksData?.books.map((book) => (
                  <Grid
                    key={book.id}
                    size={{
                      xs: 4,
                      sm: 4,
                      md: 3,
                      lg: 2.3,
                    }}
                  >
                    <Card
                      className="bookCard"
                      onClick={() => handleCardClick(book)}
                    >
                      <Box className="bookImageContainer">
                        <img
                          src={
                            book.coverImageUrl ||
                            "https://blog-cdn.reedsy.com/directories/gallery/248/large_65b0ae90317f7596d6f95bfdd6131398.jpg"
                          }
                          alt={book.title}
                          className="bookImage"
                        />
                      </Box>
                      <CardContent className="bookCardContent">
                        <Typography variant="h6" noWrap>
                          {book.title}
                        </Typography>
                          <Typography variant="body2" color="text.secondary">
                          {book.category}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {book.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {categoryToLabel[book.category]}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {booksData && (
                <Box display="flex" justifyContent="center" mt={4}>
                  <Pagination
                    count={booksData.totalPages}
                    page={page}
                    onChange={(_, newPage) => setPage(newPage)}
                    color="primary"
                  />
                </Box>
              )}
            </>
          )}
        </Paper>
      </Box>

      <Dialog
        open={!!selectedBook}
        onClose={handleCloseModal}
        fullWidth
        maxWidth={false}
        slotProps={{
          paper: {
            sx: {
              borderRadius: 2,
              p: 4,
              backgroundColor: "#fff",
              width: {
                xs: "85vw",
                sm: "80vw",
                md: "80vw",
                lg: "60vw",
              },
              maxWidth: {
                xs: "95vw",
                sm: "600px",
                md: "750px",
                lg: "900px",
              },
              maxHeight: {
                md: "80vh",
                sm: "70vh",
              },
            },
          },
        }}
      >
        {selectedBook && (
          <Box
            display="flex"
            flexDirection={{ xs: "column", md: "row" }}
            gap={3}
          >
            <Box
              flexShrink={0}
              display="flex"
              justifyContent="center"
              width={{ xs: "100%", md: "40%" }}
            >
              <img
                className="modalImage"
                src={
                  selectedBook.coverImage ||
                  "https://blog-cdn.reedsy.com/directories/gallery/248/large_65b0ae90317f7596d6f95bfdd6131398.jpg"
                }
                alt={selectedBook.title}
              />
            </Box>
            <Box flexGrow={1} p={1} gap={2}>
              <Typography
                variant="h3"
                fontWeight="bold"
                gutterBottom
                sx={{
                  fontSize: {
                    xs: "1.5rem",
                    sm: "2rem",
                    md: "2.5rem",
                    lg: "2.5rem",
                  },
                }}
              >
                {selectedBook.title}
              </Typography>
              <Typography
                variant="subtitle1"
                color="text.secondary"
                gutterBottom
              >
                By {selectedBook.author}
              </Typography>
              <Typography variant="body2">
                Genre: {categoryToLabel[selectedBook.category]}
              </Typography>
              <Typography variant="body1" mt={1}>
                {selectedBook.description}
              </Typography>
            </Box>
            <Box display="flex" mt={"auto"} justifyContent="flex-end">
                <Button
                variant="contained"
                disabled={selectedBook.availableCount === 0}
              >
                {selectedBook.availableCount === 0 ? "Not Available" : "Reserve"}
              </Button>
            </Box>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default BrowseCatalog;
