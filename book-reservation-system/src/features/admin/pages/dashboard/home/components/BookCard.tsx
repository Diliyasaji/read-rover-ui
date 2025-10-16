import React from "react";
import { Card, Box, Tooltip } from "@mui/material";
import { Book } from "../../../../types/adminTypes";

interface Props {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<Props> = ({ book, onClick }) => {
  const validImage =
    book.coverImageUrl &&
    (book.coverImageUrl.startsWith("http://books.google.com") ||
      book.coverImageUrl.startsWith(
        "https://bookreservationsystemsa.blob.core.windows.net"
      ));

  return (
    <Card className="bookCard" onClick={() => onClick(book)}>
      <Box className="bookImageContainer">
        <img
          src={
            validImage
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
  );
};

export default BookCard;
