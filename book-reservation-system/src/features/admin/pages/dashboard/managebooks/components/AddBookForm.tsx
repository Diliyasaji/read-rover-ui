import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Paper,
} from "@mui/material";
import "../ManageBooks.css";
import { AddBookDetails } from "../../../../types/AdminTypes";
import { addBookByAdmin } from "../../../../services/adminService";

interface AddBookFormProps {
  onClose: () => void;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState<AddBookDetails>({
    bookTitle: "",
    bookDescription: "",
    bookAuthor: "",
    noOfCopies: 1,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.bookTitle,
        author: formData.bookAuthor,
        description: formData.bookDescription,
        category: 1,
        noOfCopies: parseInt(formData.noOfCopies.toString(), 10),
      };

      const response = await addBookByAdmin(payload);
      console.log(" Book successfully added:", response);

      onClose();
    } catch (error) {
      console.error(" Error adding book:", error);
    }
  };

  return (
    <Box className="addbook-container">
      <Paper elevation={3} className="addbook-paper" sx={{ p: 3 }}>
        <Typography variant="h5" className="addbook-title" mb={1}>
          Add New Book
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter book details to add to the catalog
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                fullWidth
                label="Title *"
                name="bookTitle"
                value={formData.bookTitle}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Author *"
                name="bookAuthor"
                value={formData.bookAuthor}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="No. of Copies"
                name="noOfCopies"
                type="number"
                value={formData.noOfCopies}
                onChange={handleChange}
                inputProps={{ min: 1 }}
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
              />
            </Grid>
          </Grid>

          <Box
            mt={3}
            display="flex"
            justifyContent="flex-end"
            gap={2}
            className="addbook-actions"
          >
            <Button onClick={onClose} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              Save Book
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddBookForm;
