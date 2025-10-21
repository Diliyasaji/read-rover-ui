import React from "react";
import { Grid } from "@mui/material";
import BookCard from "./BookCard";
import { Book } from "../../../../types/adminTypes";

interface Props {
  books: Book[];
  onBookClick: (book: Book) => void;
}

const BookGrid: React.FC<Props> = ({ books, onBookClick }) => (
  <Grid
    className="bookGrid"
    container
    spacing={{ lg: 2, md: 4, sm: 3, xs: 2 }}
    columns={{ xs: 6, sm: 8, md: 12 }}
    mt={2}
  >
    {books.map((book) => (
      <Grid key={book.id}>
        <BookCard book={book} onClick={onBookClick} />
      </Grid>
    ))}
  </Grid>
);

export default BookGrid;
