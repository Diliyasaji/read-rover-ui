import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Paper,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "../ManageBooks.css";
import { addBookByAdmin, fetchBookByISBNGoogleApi, getAllBooks } from "../../../../services/adminService";
import { AddBookDetails } from "../../../../types/adminTypes";

interface AddBookFormProps {
  onClose: () => void;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState<AddBookDetails>({
    bookTitle: "",
    bookDescription: "",
    bookAuthor: "",
    coverImageUrl: null,
    noOfCopies: 1,
    isbn: "",
  });

  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleISBNSearch = async () => {
    if (!formData.isbn.trim()) {
      setSnackbarMessage("Please enter an ISBN number");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Fetch all books
      const response = await getAllBooks(); // response has books inside `books`
      const existingBook = response.books.find(
        (book: any) => book.isbn === formData.isbn
      );

      if (existingBook) {
        setSnackbarMessage("Book already exists in the catalog!");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      } else {
        // 2️⃣ Fetch from Google Books API if not found
        const bookData = await fetchBookByISBNGoogleApi(formData.isbn);
        if (bookData) {
          setFormData((prev) => ({
            ...prev,
            bookTitle: bookData.title,
            bookAuthor: bookData.authors.join(", "),
            bookDescription: bookData.description,
          }));
          if (bookData.thumbnail) setPreviewUrl(bookData.thumbnail);
          setSnackbarMessage("Book data fetched from Google API!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
        } else {
          setSnackbarMessage("No book found with this ISBN.");
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
        }
      }
    } catch (error) {
      console.error("Error fetching book:", error);
      setSnackbarMessage("Something went wrong! Try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }

    setLoading(false);
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Trim description to 255 chars
      const description = formData.bookDescription.slice(0, 255);

      // Use uploaded image preview as coverImageUrl if present
      const coverImageUrl = previewUrl || "";

      const payload = {
        title: formData.bookTitle,
        author: formData.bookAuthor,
        description,
        category: 1, // adjust as needed
        isbn: formData.isbn,
        coverImageUrl, // required field
        noOfCopies: Number(formData.noOfCopies),
      };

      await addBookByAdmin(payload); // POST JSON instead of FormData

      setSnackbarMessage("Book added successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);

      setTimeout(() => onClose(), 1500);
    } catch (error) {
      console.error("Error adding book:", error);
      setSnackbarMessage("Failed to add book! Please retry.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };


  return (
    <Box className="addbookContainer">
      <Paper elevation={3} className="addbookPaper" sx={{ p: 2, pt: 0 }}>
        <IconButton onClick={onClose} className="canclebtnAddBookForm">
          <CloseIcon />
        </IconButton>

        <Typography variant="h5" className="addbookTitle" mb={1}>
          Add New Book
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter book details to add to the catalog
        </Typography>

        {/* ISBN Search */}
        <Box mb={3} display="flex" gap={2}>
          <TextField
            label="Enter ISBN"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            fullWidth
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleISBNSearch}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </Button>
        </Box>

        <form onSubmit={handleSubmit} className="addBookForm">
          <Grid container spacing={2}>
            {/* Title */}
            <Grid size={12}>
              <TextField
                fullWidth
                label="Title"
                name="bookTitle"
                value={formData.bookTitle}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* Author & Copies */}
            <Grid size={6}>
              <TextField
                fullWidth
                label="Author"
                name="bookAuthor"
                value={formData.bookAuthor}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid size={6}>
              <TextField
                fullWidth
                label="Number of Copies"
                name="noOfCopies"
                type="number"
                value={formData.noOfCopies}
                onChange={handleChange}
                inputProps={{ min: 1 }}
                required
              />
            </Grid>

            {/* Description */}
            <Grid size={12}>
              <TextField
                fullWidth
                label="Description"
                name="bookDescription"
                multiline
                minRows={3}
                value={formData.bookDescription}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* Upload Image */}
            <Grid container spacing={2} alignItems="center">
              <Grid size={4}>
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    width: 200,
                    height: 50,
                    color: "#484646ff",
                    borderColor: "#484646ff",
                    textTransform: "none",
                  }}
                >
                  Upload Cover Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </Button>
              </Grid>

              {previewUrl && (
                <Grid
                  size={4}
                  paddingLeft={"100px"}
                  sx={{ display: "flex", justifyContent: "center" }}
                >
                  <img
                    src={previewUrl}
                    alt="Cover Preview"
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: "8px",
                      objectFit: "cover",
                    }}
                  />
                </Grid>
              )}
            </Grid>
          </Grid>

          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            <Button onClick={onClose} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              Save Book
            </Button>
          </Box>
        </form>
      </Paper>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddBookForm;
