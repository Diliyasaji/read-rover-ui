import React, { useEffect, useState } from "react";
import {
    Dialog,
    Box,
    Typography,
    IconButton,
    Button,
    CircularProgress,
    Snackbar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { SnackbarCloseReason } from "@mui/material/Snackbar";
import {
    Book,
    BookCategory,
    categoryToLabel,
} from "../../../../types/adminTypes";
import { getBookAvailability, reserveBook } from "../../../../services/reservationService";
import { ApiResponse } from "../../../../../admin/types/adminTypes";

interface Props {
    book: Book | null;
    onClose: () => void;
}

const BookDialog: React.FC<Props> = ({ book, onClose }) => {
    const [availabilityMessage, setAvailabilityMessage] = useState<string>("");
    const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");

    const fetchAvailability = async () => {
        if (!book) return;
        setLoading(true);

        const response: ApiResponse<number> | null = await getBookAvailability(book.id);

        if (!response) {
            setAvailabilityMessage("Error fetching availability");
            setLoading(false);
            return;
        }

        const { data, message, isSuccess } = response;

        if (!isSuccess && message === "Reservation for this book already exisits") {
            setAvailabilityMessage("Already Reserved");
        } else if (data === 0) {
            setAvailabilityMessage("Not Available");
        } else {
            setAvailabilityMessage("Reserve");
        }

        setLoading(false);
    };

    const reservation = async (bookId: number) => {
        const msg = await reserveBook(bookId);
        setMessage(msg);
        setOpenSnackbar(true);
        await fetchAvailability();
    };

    const handleClose = (
        event: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason
    ) => {
        if (reason === "clickaway") return;
        setOpenSnackbar(false);
    };

    useEffect(() => {
        fetchAvailability();
    }, [book]);

    if (!book) return null;

    const validImage =
        book.coverImageUrl &&
        (book.coverImageUrl.startsWith("http://books.google.com") ||
            book.coverImageUrl.startsWith(
                "https://bookreservationsystemsa.blob.core.windows.net"
            ));

    return (
        <Dialog
            open={!!book}
            onClose={onClose}
            fullWidth={false}
            maxWidth={false}
            className="bookDialog"
            PaperProps={{ className: "bookDialogPaper" }}
        >
            <Box className="bookDialogContent">
                <IconButton onClick={onClose} className="closeIconButton">
                    <CloseIcon />
                </IconButton>

                <Box className="bookDialogImageSection">
                    <img
                        src={
                            validImage
                                ? book.coverImageUrl
                                : "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg"
                        }
                        alt={book.title}
                        className="modalImage"
                    />
                </Box>

                <Box className="bookDialogTextSection">
                    <Typography variant="h4" fontWeight="bold" gutterBottom >
                        {book.title}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                        By {book.author}
                    </Typography>
                    <Typography variant="body2">
                        Genre: {categoryToLabel[book.category as BookCategory] || book.category}
                    </Typography>
                    <Typography variant="body1" mt={1}>
                        {book.description}
                    </Typography>
                </Box>

                <Box className="bookDialogReserveSection">
                    <Box className="bookDialogInnerReserveSection">
                        {loading ? (
                            <CircularProgress size={24} />
                        ) : (
                            <Button
                                className="reserveButton"
                                onClick={() => reservation(book.id)}
                                variant="contained"
                                disabled={
                                    availabilityMessage === "Not Available" ||
                                    availabilityMessage === "Already Reserved"
                                }
                                color={
                                    "primary"
                                }
                            >
                                {availabilityMessage}
                            </Button>
                        )}
                    </Box>
                </Box>
            </Box>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={1500}
                onClose={handleClose}
                message={message}
            />
        </Dialog>
    );
};

export default BookDialog;
