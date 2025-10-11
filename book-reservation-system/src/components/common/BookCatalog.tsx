import { Box, Grid, Pagination } from "@mui/material";
import BookCard from "./BookCard";
import { Book, BooksResponse } from "../../features/admin/types/adminTypes";
import "../../features/admin/pages/dashboard/home/Home.css"


const BookCatalog = ({booksData, setSelectedBook, page, setPage}:{booksData : BooksResponse, setSelectedBook?:React.Dispatch<React.SetStateAction<Book | null>>, page:number, setPage:React.Dispatch<React.SetStateAction<number>>}) => {
    return(
        <>
        <Grid
                className="bookGrid"
                container
                spacing={{ lg: 5, md: 4, sm: 3, xs: 2 }}
                columns={{ xs: 6, sm: 8, md: 12 }}
                mt={2}
              >
                {booksData?.books.map((book: Book) => (
                  <Grid
                    key={book.id}
                    className=""
                  >
                    <BookCard book={book} setSelectedBook={setSelectedBook} />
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
    );
}

export default BookCatalog;