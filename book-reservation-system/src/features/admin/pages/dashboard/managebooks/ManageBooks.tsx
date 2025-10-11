import "../managebooks/ManageBooks.css";
import BookCatalog from "./components/BookCatalog";
import React, { useState } from "react";
import { Box, Button, Grid, Paper, Typography } from "@mui/material";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import "./ManageBooks.css";
import AddIcon from "@mui/icons-material/Add";
import AddBookForm from "./components/AddBookForm";

interface ManageBooksProps {
  sidebarOpen: boolean;
  drawerWidth: number;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const statConfig: Record<string, { color: string; icon: React.ElementType }> = {
  "Total Books": { color: "#1e88e5", icon: Inventory2Icon },
  Available: { color: "#2e7d32", icon: MenuBookIcon },
  Reserved: { color: "#f9a825", icon: TrendingUpIcon },
  Pending: { color: "#6a1b9a", icon: PeopleAltIcon },
};

const dashboardStats = [
  { label: "Total Books", value: 14 },
  { label: "Available", value: 6 },
  { label: "Reserved", value: 8 },
  { label: "Pending", value: 2 },
];

const ManageBooks: React.FC<ManageBooksProps> = ({
  sidebarOpen,
  drawerWidth,
  setSidebarOpen,
}) => {
  const [showForm, setShowForm] = useState(false);

  const handleAddBookClick = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  return (
    <>
      <Box className="manageBookContainer">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <Box
          component="main"
          className={`manageBookMain ${sidebarOpen ? "manageBookMainOpen" : `drawerWidth70`}`}
          sx={{
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
            pb: { xs: 10, sm: 12 },
          }}
        >
          <Grid container spacing={2}>
            {dashboardStats.map((stat, index) => {
              const { icon: Icon } = statConfig[stat.label];
              return (
                <Grid size={3} key={index}>
                  <Paper elevation={1} className="manageBookPaper">
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                      <Typography variant="h5" fontWeight="bold">
                        {stat.value}
                      </Typography>
                    </Box>
                    <Icon fontSize="large" />
                  </Paper>
                </Grid>
              );
            })}
          </Grid>

          <Box className="addBtnContainer">
            <Button
              className="addButton"
              startIcon={<AddIcon />}
              onClick={handleAddBookClick}
            >
              Add Book
            </Button>
          </Box>

          {showForm && <AddBookForm onClose={handleCloseForm} />}

          <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
            <BookCatalog />
          </Box>
          <Box sx={{ height: { xs: 16, sm: 0 } }} />
        </Box>
      </Box>
    </>
  );
};

export default ManageBooks;
