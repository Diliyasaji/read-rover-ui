import React from "react";
import { Card, Box, Tooltip } from "@mui/material";
import { Book } from "../../../../types/adminTypes";
import {backupCoverImg , blobUrl} from "../../../../../../shared/constants/constant"
interface Props {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<Props> = ({ book, onClick }) => {
  const validImage =
    book.coverImageUrl &&
    (book.coverImageUrl.startsWith(
        blobUrl
      ));

  return (
    <Card className="bookCard" onClick={() => onClick(book)}>
      <Box className="bookImageContainer">
        <img
          src={
            validImage
              ? book.coverImageUrl
              : backupCoverImg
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
