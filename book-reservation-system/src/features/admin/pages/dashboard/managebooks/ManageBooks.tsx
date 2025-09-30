import React from "react";
import { Box, Paper } from "@mui/material";
import '../managebooks/managebooks.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
interface ManageBooksProps {
  sidebarOpen: boolean;
  drawerWidth: number;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

}

const NAVBAR_HEIGHT = 64;


const ManageBooks: React.FC<ManageBooksProps> = ({ sidebarOpen, drawerWidth, setSidebarOpen }) => {
  const dynamicStyles = {
    paddingTop: `${NAVBAR_HEIGHT + 16}px`,
    marginLeft: sidebarOpen ? `${drawerWidth}px` : 0,
  };
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <Box
        component="main"
        className={`managebooks-main ${sidebarOpen ? 'managebooks-main-open' : ''}`}

        style={dynamicStyles}
      >
        <Paper className="managebooks-paper">
          <h1 className="managebooks-heading">Welcome to ReadRover!</h1>
          <p className="managebooks-paragraph">This is your page for manageing the Books.</p>
        </Paper>
      </Box>
    </>
  );
};

export default ManageBooks;
