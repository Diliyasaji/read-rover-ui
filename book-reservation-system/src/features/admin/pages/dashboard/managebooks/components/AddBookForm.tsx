import React, { useState } from "react";
import { Box, TextField, Button, Typography, Grid, Paper, IconButton, Snackbar, Alert, } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useForm, Controller } from "react-hook-form";
import "../ManageBooks.css";
import { addBookByAdmin, getBookDetailsByGoogle, getBookByIsbn } from "../../../../services/adminService";
import { AddBookDetails, BookCategory, categoryToLabel } from "../../../../types/adminTypes";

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
  const [coverBase64, setCoverBase64] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );
  const [loading, setLoading] = useState(false);
  const [coverFile, setCoverFile] = useState<string | File | null>(null);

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
      const response = await getBookByIsbn(isbnCode);

      if (response?.data?.isSuccess === true) {
        setSnackbarMessage("Book already exists in the catalog!");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      } else if (response?.data?.isSuccess === false) {
        const bookData = await getBookDetailsByGoogle(isbnCode);

        if (bookData?.data?.items?.length > 0) {
          const volumeInfo = bookData.data.items[0].volumeInfo;
          

          setValue("bookTitle", volumeInfo.title || "");
          setValue("bookAuthor", (volumeInfo.authors || []).join(", "));

          let desc = volumeInfo.description || "";
          if (desc.length > 255) {
            const truncated = desc.slice(0, 255);
            const lastPeriodIndex = truncated.lastIndexOf(".");
            desc =
              lastPeriodIndex !== -1 && lastPeriodIndex > 100
                ? truncated.slice(0, lastPeriodIndex + 1)
                : truncated;
          }
          setValue("bookDescription", desc);

          if (volumeInfo.imageLinks?.thumbnail) {
            setPreviewUrl(volumeInfo.imageLinks.thumbnail);
            setValue("coverImageUrl", volumeInfo.imageLinks.thumbnail);
          }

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
    } finally {
      setLoading(false);
    }
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };
  const onSubmit = async (data: AddBookDetails) => {
    try {
      const formData = new FormData();
      formData.append("Title", data.bookTitle);
      formData.append("Author", data.bookAuthor);
      formData.append("Description", data.bookDescription);
      formData.append("Category", "1");
      formData.append("Isbn", data.isbnCode);
      formData.append("Category", data.category.toString());
      if (coverFile) {
        formData.append("CoverImage", coverFile);
      }
      for (const [key, value] of formData.entries()) {
      }

      await addBookByAdmin(formData);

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

        <Box className="isbnTextField">
          <Controller
            name="isbnCode"
            control={control}
            rules={{ required: "ISBN is required" }}
            render={({ field }) => (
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
              <Controller
                name="bookTitle"
                control={control}
                rules={{ required: "Title is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Title"
                    required
                    size="small"
                  />
                )}
              />
            </Grid>

            <Grid size={6}>
              <Controller
                name="bookAuthor"
                control={control}
                rules={{ required: "Author is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Author"
                    required
                    size="small"
                  />
                )}
              />
            </Grid>

            <Grid size={6}>
              <Controller
                name="noOfCopies"
                control={control}
                rules={{ required: true, min: 1 }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Number of Copies"
                    type="number"
                    inputProps={{ min: 1 }}
                    required
                    size="small"
                  />
                )}
              />
            </Grid>
            <Grid size={6}>
              <Controller
                name="category"
                control={control}
                defaultValue={undefined}
                rules={{ required: "Category is required" }}
                render={({ field: { onChange, value, ...restField } }) => (
                  <TextField
                    select
                    fullWidth
                    label="Category"
                    required
                    size="small"
                    className="selectCategory"
                    value={value !== undefined ? value : "placeholder"} 
                    onChange={(e) => {
                      const val = e.target.value;
                      onChange(val === "placeholder" ? undefined : Number(val));
                    }}
                    {...restField}
                    SelectProps={{ native: true }}
                  >
                    <option value="placeholder" disabled>
                      Select a category
                    </option>

                    {Object.values(BookCategory)
                      .filter((v) => typeof v === "number")
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {categoryToLabel[cat as BookCategory]}
                        </option>
                      ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid size={12}>
              <Controller
                name="bookDescription"
                control={control}
                rules={{ required: "Description is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Description"
                    multiline
                    minRows={3}
                    required
                    size="small"
                  />
                )}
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
                <Grid size={4} className="previewImage">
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


          <Box className="addBookBtn">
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
