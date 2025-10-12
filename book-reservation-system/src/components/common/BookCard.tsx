import { Box, Card, IconButton } from "@mui/material";
import { Book } from "../../features/admin/types/adminTypes";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import "../../features/admin/pages/dashboard/home/Home.css";
import "./BookCard.css";
import { backupCoverImg, blobUrl, googleUrl } from "../../shared/constants/constant";

const BookCard = ({
  book,
  setSelectedBook,
  isAdminAccess = false,
  onOpenMenu,
}: {
  book: Book;
  setSelectedBook?: React.Dispatch<React.SetStateAction<Book | null>>;
  isAdminAccess?: boolean;
  onOpenMenu?: (anchorEl: HTMLElement, book: Book) => void;
}) => {
  const handleCardClick = () => setSelectedBook?.(book);
  const handleMenuClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    onOpenMenu?.(e.currentTarget, book);
  };

  return (
    <Card className="bookCard" onClick={handleCardClick}>
      <Box className="bookImageContainer">
        <img
          src={
            book.coverImageUrl &&
            (book.coverImageUrl.startsWith(googleUrl) ||
              book.coverImageUrl.startsWith(
                blobUrl
              ))
              ? book.coverImageUrl
              : backupCoverImg
          }
          alt={book.coverImageUrl}
          className="bookImage"
        />
      </Box>

      <div className="bookCardContent">
        <div className="titleText">{book.title}</div>
        <div className="authorText">{book.author}</div>
        <div className="categoryText">{book.category}</div>
      </div>

      {isAdminAccess && (
        <div className="bookMenuWrap">
          <IconButton
            aria-label="more options"
            onClick={handleMenuClick}
            className="bookMenuBtn"
            disableRipple
          >
            <MoreVertIcon className="bookMenuIcon" />
          </IconButton>
        </div>
      )}
    </Card>
  );
};

export default BookCard;
