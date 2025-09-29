import React from "react";
import { Box, Paper } from "@mui/material";
import Navbar from "./Navigation/NavBar";

interface HomeProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  drawerWidth: number;
}

const NAVBAR_HEIGHT = 64;

const Home: React.FC<HomeProps> = ({ sidebarOpen, setSidebarOpen, drawerWidth }) => {
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box
        component="main"
        className="Home"
        sx={{
          pt: `${NAVBAR_HEIGHT + 16}px`,
          px: 3,
          // minHeight: "100vh",
          mt: "40px",
          // backgroundColor: "#f5f5f5",
          transition: "margin-left 0.3s",
          marginLeft: sidebarOpen ? `${drawerWidth}px` : 0,
        }}
      >
        <Paper sx={{ p: 4 }}>
          <h1>Welcome to ReadRover!</h1>
          <p>This is your portal homepage.</p>
        </Paper>
      </Box>
    </>
  );
};

export default Home;
