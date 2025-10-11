import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Card,
  Typography,
  CircularProgress,
  Pagination,
  Dialog,
  Button,
  Grid,
  Tooltip,
  IconButton,
} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../redux/store";
import { getSidebarWidth } from "../../../../../../components/layout/sidebarAdmin/SidebarAdmin";
import "../../home/home.css";
import { getAllBooks, keywordSearch } from "../../../../folder/adminService";
import { Book, BookCategory, BooksResponse, BrowseCatalogProps, categoryToLabel } from "../../../../types/adminTypes";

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
  const [isMobile, SetIsMobile] = useState(false);

  useEffect(() => {
    handleResize();
    console.log(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleResize = () => {
    window.innerWidth < 768 ? SetIsMobile(true) : SetIsMobile(false)
  }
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
          data = await getAllBooks({ page, size: 18 });
        }
        setBooksData(data.data);
        console.log("Fetched books data:", data.data);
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
            user.role === "Admin" && !isMobile
              ? `${getSidebarWidth(sidebarOpen)}px`
              : "0px",
        }}
      >
        <Paper className="homePaper">
          {loading ? (
            <Box className="bookGrid">
              <CircularProgress />
            </Box>
          ) : (
            <>
              {booksData?.books.length === 0 ? (
                <Box className="bookGrid" sx={{ textAlign: "center", mt: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    No matching results found.
                  </Typography>
                </Box>
              ) : (
                <>
                  <Grid
                    className="bookGrid"
                    container
                    spacing={{ lg: 2, md: 4, sm: 3, xs: 2 }}
                    columns={{ xs: 6, sm: 8, md: 12 }}
                    mt={2}
                  >
                    {booksData?.books.map((book) => (
                      <Grid key={book.id}>
                        <Card
                          className="bookCard"
                          onClick={() => handleCardClick(book)}
                        >
                          <Box className="bookImageContainer">
                            <img
                              src={
                                book.coverImageUrl &&
                                  (book.coverImageUrl.startsWith("http://books.google.com") ||
                                    book.coverImageUrl.startsWith("https://bookreservationsystemsa.blob.core.windows.net"))
                                  ? book.coverImageUrl
                                  : "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg"
                              }
                              alt={book.title}
                              className="bookImage"
                            />
                          </Box>
                          <div className="bookCardContent">
                            <Tooltip title={book.title} arrow>
                              <div className="titleText">{book.title}</div>
                            </Tooltip>
                            <div className="authorText">{book.author}</div>
                            <div className="categoryText">{book.category}</div>
                          </div>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>

                  {booksData && (
                    <Box className="paginationContainer">
                      <Pagination
                        className="pagination"
                        count={booksData.totalPages}
                        page={page}
                        onChange={(_, newPage) => setPage(newPage)}
                        color="primary"
                      />
                    </Box>
                  )}
                </>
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

            <IconButton
              onClick={handleCloseModal}
              className="closeIconButton"
            >
              <CloseIcon />
            </IconButton>


            <Box
              width={{ xs: "100%", md: "40%" }}
            >
              <img
                src={
                  (selectedBook.coverImageUrl &&
                    (selectedBook.coverImageUrl.startsWith("http://books.google.com") ||
                      selectedBook.coverImageUrl.startsWith("https://bookreservationsystemsa.blob.core.windows.net")))
                    ? selectedBook.coverImageUrl
                    : "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg"
                }
                alt={selectedBook.title}
                className="modalImage"
              />
            </Box>
            <Box width={{ xs: "100%", md: "55%" }} flexGrow={1} p={1} gap={2}>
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
                Genre: {categoryToLabel[selectedBook.category as BookCategory] || selectedBook.category}

              </Typography>
              <Typography variant="body1" mt={1}>
                {selectedBook.description}
              </Typography>
            </Box>
            <Box display="flex" mt={"auto"} justifyContent="flex-end">
              <Box display="flex" mt={"auto"} justifyContent="flex-end">
                <Button
                  variant="contained"
                  disabled
                >
                  Reserve
                </Button>
              </Box>

            </Box>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default BrowseCatalog;
