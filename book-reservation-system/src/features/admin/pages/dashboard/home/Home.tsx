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
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Grid
} from "@mui/material";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import { getSidebarWidth } from "../../../../../components/layout/sidebarAdmin/SidebarAdmin";
import "../home/Home.css";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";

interface HomeProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  category: string;
  coverImage?: string;
}

interface BooksResponse {
  totalBooks: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  books: Book[];
}

const Home: React.FC<HomeProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [booksData, setBooksData] = useState<BooksResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://localhost:44370/api/Book/GetBooks?page=${page}`);
        const data = await response.json();
        setBooksData(data);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [page]);

  const handleCardClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box
        component="main"
        className="homeMain"
        sx={{
          transition: "margin-left 0.3s",
          marginLeft: user.role === "Admin" ? `${getSidebarWidth(sidebarOpen)}px` : "0px",
          padding: 3,
        }}
      >
        <Paper className="homePaper" sx={{ padding: 3 }}>
          {loading ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Grid container spacing={4} mt={2}>
                {booksData?.books.map((book) => (
                  <Grid size={2.4} key={book.id}>
                    <Card
                      className="bookCard"
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.05)" },
                      }}
                      onClick={() => handleCardClick(book)}
                    >
                      <Box display="flex" justifyContent="center" alignItems="center" mt={2}>
                        <img
                          src={
                            book.coverImage ||
                            "https://blog-cdn.reedsy.com/directories/gallery/248/large_65b0ae90317f7596d6f95bfdd6131398.jpg"
                          }
                          alt={book.title}
                          className="bookImage"

                        />
                      </Box>
                      <CardContent sx={{ textAlign: "center" }}>
                        <Typography variant="h6" noWrap>
                          {book.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {book.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {book.category}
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
        maxWidth="md"
        slotProps={{
          paper: {
            sx: { borderRadius: 1, p: 4, backgroundColor: "#fff" },
          },
        }}
      >
        {selectedBook && (
          <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={3}>
            <Box flexShrink={0} display="flex" justifyContent="center" width={{ xs: "100%", md: "40%" }}>
              <img
                src={
                  selectedBook.coverImage ||
                  "https://blog-cdn.reedsy.com/directories/gallery/248/large_65b0ae90317f7596d6f95bfdd6131398.jpg"
                }
                alt={selectedBook.title}
                style={{
                  width: "100%",
                  maxWidth: "250px",
                  height: "auto",
                  borderRadius: "5px",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                }}
              />
            </Box>
            <Box flexGrow={1} p={1}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                {selectedBook.title}
              </Typography>

              <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                By {selectedBook.author}
              </Typography>

              <Typography 
                variant="body2"

              >
                Genre: {selectedBook.category}
              </Typography>
              <Typography mt={4} variant="body1">

                Description: {selectedBook.description}
              </Typography>


            </Box>
            <Box display="flex" mt={"auto"} justifyContent="flex-end">

              <Button variant="contained">Reserve</Button>
            </Box>
          </Box>
        )}
      </Dialog>

    </>
  );
};

export default Home;
