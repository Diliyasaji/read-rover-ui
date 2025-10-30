import React, { useRef, useState } from "react";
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
import AddIcon from "@mui/icons-material/Add";
import { useForm, Controller } from "react-hook-form";
import "../ManageBooks.css";
import {
  addBookByAdmin,
  getBookDetailsByGoogle,
  getBookByIsbn,
} from "../../../../services/adminService";
import {
  AddBookDetails,
  BookCategory,
  categoryToLabel,
} from "../../../../types/adminTypes";
import ConfirmDialog from "../../../../../../components/common/ConfirmationModel";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { MAX_DESCRIPTION_LENGTH, MIN_TRUNCATE_LENGTH } from "../../../../../../shared/constants/constant";
import LoadingState from "../../../../../../components/common/LoadingState";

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
    mode: "onChange",
    defaultValues: {
      bookTitle: "",
      bookDescription: "",
      bookAuthor: "",
      coverImage: "",
      noOfCopies: 1,
      isbnCode: "",
    },
  });
  const [coverBase64, setCoverBase64] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmType, setConfirmType] = useState<"save" | "cancel" | null>(null);
  const [formDataState, setFormDataState] = useState<any>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<
    "success" | "error"
  >("success");
  const [loadingMessage, setLoadingMessage] = useState("Please wait...");
  const [loading, setLoading] = useState(false);
  const [lodingComponent, setLoadingComponent] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };
  const truncateDescription = (description: string): string => {
    if (description.length <= MAX_DESCRIPTION_LENGTH) {
      return description;
    }

    const truncated = description.slice(0, MAX_DESCRIPTION_LENGTH);
    const lastPeriodIndex = truncated.lastIndexOf(".");

    return lastPeriodIndex !== -1 && lastPeriodIndex > MIN_TRUNCATE_LENGTH
      ? truncated.slice(0, lastPeriodIndex + 1)
      : truncated;
  };

  const convertBlobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

  const processBookImage = async (imageUrl: string) => {
    try {
      setPreviewUrl(imageUrl);

      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const base64String = await convertBlobToBase64(blob);

      setCoverBase64(base64String);

      const filename = imageUrl.split("/").pop()?.split("?")[0] || "cover.jpg";
      const file = new File([blob], filename, { type: blob.type });
      setCoverFile(file);
    } catch (error) {
      console.warn("Failed to process book image:", error);
    }
  };

  const populateFormWithBookData = async (volumeInfo: any) => {
    setValue("bookTitle", volumeInfo.title || "");
    setValue("bookAuthor", (volumeInfo.authors || []).join(", "));
    setValue("bookDescription", truncateDescription(volumeInfo.description || ""));

    if (volumeInfo.imageLinks?.thumbnail) {
      await processBookImage(volumeInfo.imageLinks.thumbnail);
    }
  };

  const handleISBNSearch = async () => {
    const isbnCode = getValues("isbnCode").trim();
    if (!isbnCode) {
      showSnackbar("Please enter an ISBN number", "error");
      return;
    }

    setLoading(true);
    try {
      const existingBookResponse = await getBookByIsbn(isbnCode);
      if (existingBookResponse?.data?.isSuccess === true) {
        showSnackbar("Book Already exist", "error");
        return;
      }
      const googleBooksResponse = await getBookDetailsByGoogle(isbnCode);
      const books = googleBooksResponse?.data?.items;
      if (!books || books.length === 0) {
        showSnackbar("No book found with this ISBN.", "error");
        return;
      }
      await populateFormWithBookData(books[0].volumeInfo);
      showSnackbar("Book data fetched from Google API!", "success");

    } catch (error) {
      console.error("Error fetching book:", error);
      showSnackbar("Failed to fetch book data. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      showSnackbar("Only PNG and JPG image formats are allowed.", "error");
      e.target.value = "";
      return;
    }

    setCoverFile(file);
    setPreviewUrl(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onloadend = () => setCoverBase64(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      showSnackbar("Only PNG and JPG image formats are allowed.", "error");
      setSnackbarOpen(true);
      return;
    }

    setCoverFile(file);
    setPreviewUrl(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onloadend = () => setCoverBase64(reader.result as string);
    reader.readAsDataURL(file);
  };


  const onSubmit = (data: AddBookDetails) => {
    setFormDataState(data);
    setConfirmType("save");
    setConfirmOpen(true);
  };
  const createBookFormData = (data: AddBookDetails): FormData => {
    const formData = new FormData();
    formData.append("Title", data.bookTitle);
    formData.append("Author", data.bookAuthor);
    formData.append("Description", data.bookDescription);
    formData.append("Category", data.category.toString());
    formData.append("Isbn", data.isbnCode);

    if (coverBase64) {
      formData.append("CoverImage", coverFile as Blob);
    } else if (data.coverImage) {
      formData.append("CoverImage", data.coverImage);
    }

    return formData;
  };

  const handleCancel = () => {
    setConfirmType("cancel");
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    setConfirmOpen(false);
    try {
      if (confirmType === "cancel") {
        onClose();
        return;
      }
      if (confirmType === "save" && formDataState) {
        setLoadingMessage("Saving new book...");
        setLoadingComponent(true);
        const formData = createBookFormData(formDataState);
        await addBookByAdmin(formData);
        showSnackbar("Book added successfully!", "success");
        await new Promise((resolve) => setTimeout(resolve, 2500));
        onClose();
      }
    } catch (error) {
      showSnackbar("Failed to process your request! Please retry.", "error");
      console.error(error);
    } finally {
      setLoadingComponent(false);
    }
  };


  return (
    <ClickAwayListener
      onClickAway={(event) => {
      }}
    >
      <Box className="addbookContainer"  >
        <Paper elevation={3} className="addBookPaper" >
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
              rules={{
                required: "ISBN is required",
                validate: (value) => {
                  if (!/^\d*$/.test(value)) return "ISBN can't have alphabets";
                  if (value.length !== 13) return "ISBN must be exactly 13 digits";
                  return true;
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="ISBN"
                  required
                  fullWidth
                  error={!!errors.isbnCode}
                  helperText={errors.isbnCode?.message}
                  size="small"
                  inputProps={{ maxLength: 13 }}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*$/.test(value) && value.length <= 13) {
                      field.onChange(value);
                    } else if (!/^\d*$/.test(value)) {
                      field.onChange(value.replace(/\D/g, ""));
                    }
                  }}
                />
              )}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleISBNSearch}
              disabled={loading} className="addBookFormBtns"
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
                  rules={{
                    required: "Title is required",
                    maxLength: { value: 50, message: "Title cannot exceed 50 characters" },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Title"
                      required
                      error={!!errors.bookTitle}
                      helperText={errors.bookTitle?.message}
                      size="small"
                      inputProps={{ maxLength: 50 }}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 50) field.onChange(value);
                      }}
                    />
                  )}
                />
              </Grid>


              <Grid size={6}>
                <Controller
                  name="bookAuthor"
                  control={control}
                  rules={{
                    required: "Author is required",
                    maxLength: { value: 50, message: "Author cannot exceed 50 characters" },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Author"
                      required
                      error={!!errors.bookAuthor}
                      helperText={errors.bookAuthor?.message}
                      size="small"
                      inputProps={{ maxLength: 50 }}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 50) field.onChange(value);
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid size={6}>
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: "Category is required" }}
                  render={({ field }) => (
                    <TextField
                      select
                      fullWidth
                      className="selectCategory"
                      label="Category"
                      required
                      size="small"
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      SelectProps={{ native: true }}
                    >
                      <option value="" disabled>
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
                  rules={{
                    required: "Description is required",
                    maxLength: {
                      value: 255,
                      message: "Description cannot exceed 255 characters",
                    },
                  }}
                  render={({ field, fieldState: { error } }) => (
                    <Box position="relative">
                      <TextField
                        {...field}
                        fullWidth
                        label="Description"
                        multiline
                        minRows={3}
                        required
                        size="small"
                        error={!!error}
                        helperText={
                          error ? (
                            error.message
                          ) : (
                            <span
                              style={{
                                color: (field.value?.length || 0) >= 255 ? "red" : "gray",
                              }}
                            >
                              {field.value?.length || 0}/255
                            </span>
                          )
                        }
                        inputProps={{
                          maxLength: 255,
                        }}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value.length <= 255) {
                            field.onChange(value);
                          }
                        }}
                      />
                    </Box>

                  )}
                />
              </Grid>


              <Grid
                size={12}
                display="flex"
                justifyContent="center"
                alignItems="center"
              >
                <Box
                  className="uploadImagePreview"
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  sx={{
                    border: `2px dashed ${isDragging ? "#1976d2" : "#bdbdbd"}`,
                    backgroundColor: isDragging ? "rgba(25,118,210,0.05)" : "transparent",
                    width: 180,
                    height: 210,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 2,
                    cursor: "pointer",
                  }}
                >
                  {previewUrl ? (
                    <Box className="imagePreviewBox">
                      <img
                        style={{ width: "100%", maxHeight: "220px", objectFit: "cover", borderRadius: "8px" }}
                        className="previewImage"
                        src={previewUrl}
                        alt="Uploaded Preview"
                      />
                    </Box>
                  ) : (
                    <Box className="plusIcon" textAlign="center">
                      <IconButton>
                        <AddIcon fontSize="large" color="primary" />
                      </IconButton>
                      <Typography variant="body2" color="text.secondary">
                        Drag & Drop or Click to Upload
                      </Typography>
                    </Box>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/png, image/jpeg"
                    style={{ display: "none" }}
                    onChange={handleImageChange}
                  />
                </Box>
              </Grid>

            </Grid>

            <Box className="addBookBtn">
              <Button onClick={handleCancel} variant="outlined" color="inherit" className="addBookFormBtns">
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary" className="addBookFormBtns">
                Save
              </Button>
            </Box>
          </form>
        </Paper>

        <ConfirmDialog
          open={confirmOpen}
          title={confirmType === "save" ? "Confirm Save" : "Confirm Cancel"}
          message={
            confirmType === "save"
              ? "Are you sure you want to save this book?"
              : "Are you sure you want to cancel? All entered data will be lost."
          }
          onConfirm={handleConfirmAction}
          onCancel={() => setConfirmOpen(false)}
        />
        <LoadingState loading={lodingComponent} message="Saving new book...." />

        <Snackbar
          open={snackbarOpen}
          className="snackbar"
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </ClickAwayListener>
  );
};

export default AddBookForm;
