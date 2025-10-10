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
import { useForm, Controller } from "react-hook-form";
import "../ManageBooks.css";
import {
  addBookByAdmin,
  fetchBookByISBNGoogleApi,
  getAllBooks,
} from "../../../../services/adminService";
import { AddBookDetails } from "../../../../types/adminTypes";

interface AddBookFormProps {
  onClose: () => void;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ onClose }) => {
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<AddBookDetails>({
    defaultValues: {
      bookTitle: "",
      bookDescription: "",
      bookAuthor: "",
      coverImageUrl: "",
      noOfCopies: 1,
      isbnCode: "",
    },
  });

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<
    "success" | "error"
  >("success");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<AddBookDetails>({
    bookTitle: "",
    bookDescription: "",
    bookAuthor: "",
    coverImageUrl: "",
    noOfCopies: 1,
    isbnCode: "",
  });


  const handleISBNSearch = async () => {
    const isbnCode = getValues("isbnCode").trim();

    if (!isbnCode) {
      setSnackbarMessage("Please enter an ISBN number");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);

    try {
      const allBooks = await getAllBooks();
      const existingBook = allBooks.find((book) => book.isbn === isbnCode);

      if (existingBook) {
        setSnackbarMessage("Book already exists in the catalog!");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      } else {
        const bookData = await fetchBookByISBNGoogleApi(isbnCode);
        if (bookData) {
          setValue("bookTitle", bookData.title);
          setValue("bookAuthor", bookData.authors.join(", "));

          setFormData((prev) => ({
            ...prev,
            bookTitle: bookData.title,
            bookAuthor: bookData.authors.join(", "),
          }));

          let desc = bookData.description || "";
          if (desc.length > 255) {
            const truncated = desc.slice(0, 255);
            const lastPeriodIndex = truncated.lastIndexOf(".");
            if (lastPeriodIndex !== -1 && lastPeriodIndex > 100) {
              desc = truncated.slice(0, lastPeriodIndex + 1);
            } else {
              desc = truncated;
            }
          }

          setValue("bookDescription", desc);
          setFormData((prev) => ({ ...prev, bookDescription: desc }));

          if (bookData.thumbnail) {
            setPreviewUrl(bookData.thumbnail);
            setValue("coverImageUrl", bookData.thumbnail);
            setFormData((prev) => ({ ...prev, coverImageUrl: bookData.thumbnail }));
          }

          setSnackbarMessage("Book data fetched from Google API!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
        }

        else {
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
    } finally {
      setLoading(false);
    }
  }
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileOrValue = e.target.files?.[0];

    if (fileOrValue instanceof File) {
      const preview = URL.createObjectURL(fileOrValue);
      setPreviewUrl(preview);
      setValue("coverImageUrl", fileOrValue);
    } else if (fileOrValue) {
      setPreviewUrl(fileOrValue as string);
      setValue("coverImageUrl", fileOrValue);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      console.log("Updated form data:", updated);
      return updated;
    });
  };

  const onSubmit = async (data: AddBookDetails) => {
    try {
      const payload = {
        title: data.bookTitle,
        author: data.bookAuthor,
        description: data.bookDescription,
        category: 1,
        isbn: data.isbnCode,
        coverImageUrl: data.coverImageUrl || "",
      };

      await addBookByAdmin(payload);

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
      <Paper elevation={3} className="addBookPaper">
        <IconButton onClick={onClose} className="canclebtnAddBookForm">
          <CloseIcon />
        </IconButton>

        <Typography className="addBookTitle" mb={1}>
          Add New Book
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter book details to add to the catalog
        </Typography>

        <Box className='isbnTextField' >
          <Controller
            name="isbnCode"
            control={control}
            rules={{ required: "ISBN is required" }}
            render={({ field }: any) => (
              <TextField
                {...field}
                label="ISBN"
                required
                fullWidth
                error={!!errors.isbnCode}
                helperText={errors.isbnCode?.message}
                size="small"
              />
            )}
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

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                fullWidth
                label="Title"
                name="bookTitle"
                value={formData.bookTitle}
                onChange={handleChange}
                required
                size="small"
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Author"
                name="bookAuthor"
                value={formData.bookAuthor}
                onChange={handleChange}
                required
                size="small"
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
                size="small"
              />
            </Grid>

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
                size="small"
              />
            </Grid>

            <Grid container spacing={2} alignItems="center">
              <Grid size={4}>
                <Button
                  variant="outlined"
                  component="label"
                  className="uploadCoverImage"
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
                  size={4} className='previewImage'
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


          <Box className='addBookBtn' >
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
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddBookForm;
