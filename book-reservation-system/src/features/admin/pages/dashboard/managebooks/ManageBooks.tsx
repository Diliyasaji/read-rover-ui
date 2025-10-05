import React, { useState } from "react";
import { Box, Button, Grid, IconButton, Paper, Typography } from "@mui/material";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import "../managebooks/ManageBooks.css";
import AddIcon from "@mui/icons-material/Add";
import AddBookForm from "./components/AddBookForm";
interface ManageBooksProps {
  sidebarOpen: boolean;
  drawerWidth: number;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NAVBAR_HEIGHT = 20;

const statConfig: Record<
  string,
  { color: string; icon: React.ElementType }
> = {
  "Total Books": { color: "#1e88e5", icon: Inventory2Icon },
  "Available": { color: "#2e7d32", icon: MenuBookIcon },
  "Reserved": { color: "#f9a825", icon: TrendingUpIcon },
  "Pending": { color: "#6a1b9a", icon: PeopleAltIcon },
};

// Backend response (no color/icon)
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
  const dynamicStyles = {
    paddingTop: `${NAVBAR_HEIGHT + 16}px`,
    marginLeft: sidebarOpen ? `${drawerWidth}px` : 0,
  };
  const [showForm, setShowForm] = useState(false);

  const handleAddBookClick = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);


  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <Box
        component="main"
        className={`managebooks-main ${sidebarOpen ? "managebooks-main-open" : ""
          }`}
        style={dynamicStyles}
      >
        <Grid container spacing={2}>
          {dashboardStats.map((stat, index) => {
            const { color, icon: Icon } = statConfig[stat.label];
            return (
              <Grid size={3} key={index}>
                <Paper
                  elevation={1}
                  sx={{
                    borderRadius: 2,
                    p: 2.5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid #e0e0e0",
                    backgroundColor: "#fff",
                  }}
                >
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="h5" fontWeight="bold" sx={{ color }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <Icon fontSize="large" sx={{ color }} />
                </Paper>
              </Grid>
            );
          })}
        </Grid>
        <Box
          display="flex"
          flexDirection="row"
          justifyContent="flex-end"
          marginTop="10px"
          marginX="10px"
        >
          <Button className="addButton" startIcon={<AddIcon />} onClick={handleAddBookClick}>
            Add Book
          </Button>
        </Box>

        {showForm && <AddBookForm onClose={handleCloseForm} />}
      </Box>
    </>
  );
};

export default ManageBooks;
