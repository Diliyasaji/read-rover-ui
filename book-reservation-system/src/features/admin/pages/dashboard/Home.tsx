import React from "react";
import { Box, Paper } from "@mui/material";
import Navbar from "../../../../components/layout/Navigation/NavBar";

// Import the CSS file
import './styles/home.css';

interface HomeProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  drawerWidth: number;
}

const NAVBAR_HEIGHT = 64;

const Home: React.FC<HomeProps> = ({ sidebarOpen, drawerWidth, setSidebarOpen }) => {
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box
        component="main"
        className={`home-main ${sidebarOpen ? 'home-main-open' : ''}`}
      >
        <Paper className="home-paper">
          <h1 className="home-heading">Welcome to ReadRover!</h1>
          <p className="home-paragraph">This is your portal homepage.</p>
        </Paper>
      </Box>
    </>
  );
};

export default Home;
