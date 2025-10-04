import React from "react";
import { Box, Paper } from "@mui/material";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import { getSidebarWidth } from "../../../../../components/layout/sidebar-admin/SidebarAdmin"; 
import '../home/Home.css';
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";


interface HomeProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Home: React.FC<HomeProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const user = useSelector((state: RootState) => state.auth.user);
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box
        component="main"
        className="home-main"
        sx={{
          transition: "margin-left 0.3s",
          marginLeft: user.role === "Admin" ? `${getSidebarWidth(sidebarOpen)}px` : "0px",
          padding: 2,
        }}
      >
        <Paper className="home-paper">
          <h1 className="home-heading">Welcome to ReadRover!</h1>
          <p className="home-paragraph">This is portal for homepage.</p>
        </Paper>
      </Box>
    </>
  );
};

export default Home;
