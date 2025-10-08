import React, { useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import EditBookDialog from "./EditBook";
import UpdateBookIdDialog from "./UpdateBookID";
import "../managebooks/ManageBooks.css";

interface ManageBooksProps {
  sidebarOpen: boolean;
  drawerWidth: number;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ManageBooks: React.FC<ManageBooksProps> = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  const [openIdDialog, setOpenIdDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  function handleBookIdConfirm(bookId: string) {
    setSelectedBookId(bookId);
    setOpenEditDialog(true);
  }

  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Button
        onClick={() => setOpenEditDialog(true)}
      >
        Edit Book
      </Button>
      <Box className={`managebooks-main ${sidebarOpen ? "managebooks-main-open" : ""}`}>
        <Paper className="managebooks-paper" elevation={1}>
          <Typography className="managebooks-heading">Welcome to ReadRover!</Typography>
          <Typography className="managebooks-paragraph">
            This is admin page to manage the Books.
          </Typography>

          <Box className="mb-toolbar">
            <Button variant="contained" color="primary" onClick={() => setOpenIdDialog(true)}>
              Update Book
            </Button>
          </Box>
        </Paper>
      </Box>

      <UpdateBookIdDialog
        open={openIdDialog}
        onClose={() => setOpenIdDialog(false)}
        onConfirm={handleBookIdConfirm}
      />

      <EditBookDialog
        open={openEditDialog}
        onClose={() => setOpenEditDialog(false)}
        bookId={selectedBookId}
        onSaved={() => setOpenEditDialog(false)}
      />
    </>
  );
};

export default ManageBooks;
