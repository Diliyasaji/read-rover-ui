import { Box, Card, IconButton } from "@mui/material";
import { Book } from "../../features/admin/types/adminTypes";
import "../../features/admin/pages/dashboard/home/Home.css";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import "./BookCard.css";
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
  const handleCardClick = () => {
    setSelectedBook?.(book);
  };

  return (
    <>
      <Card className="bookCard" onClick={() => handleCardClick()}>
        <Box className="bookImageContainer">
          <img
            src={
              book.coverImageUrl &&
              (book.coverImageUrl.startsWith("http://books.google.com") ||
                book.coverImageUrl.startsWith(
                  "https://bookreservationsystemsa.blob.core.windows.net"
                ))
                ? book.coverImageUrl
                : "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg"
            }
            alt={book.coverImageUrl}
            className="bookImage"
          />
          {isAdminAccess && (
            <div className="bookImageOverlay">
              <IconButton
                aria-label="more options"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenMenu?.(e.currentTarget as HTMLElement, book);
                }}
                className="bookMenuBtn"
                disableRipple
              >
                <MoreVertIcon className="bookMenuIcon" />
              </IconButton>
            </div>
          )}
        </Box>
        <div className="bookCardContent">
          <div className="titleText">{book.title}</div>
          <div className="authorText" color="text.secondary">
            {book.author}
          </div>
          <div className="categoryText" color="text.secondary">
            {book.category}
          </div>
        </div>
      </Card>
    </>
  );
};

export default BookCard;
