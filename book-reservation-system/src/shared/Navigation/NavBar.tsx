import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import { RootState, store } from "../../redux/store";
import {
  AppBar, Avatar, Toolbar, Typography, Box, IconButton,
  Menu, MenuItem, Divider, ListItemText, Button
} from "@mui/material";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from '@mui/icons-material/Menu';

import AdminSidebar from "./SidebarAdmin";
import { clearUser } from "../../features/admin/redux/slice/authSlice";
import { signOut } from "firebase/auth";
import { Auth } from "../firebase/config";

const Navbar: React.FC<{ sidebarOpen: boolean; setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>> }> = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [anchorUser, setAnchorUser] = useState<null | HTMLElement>(null);
  const [anchorNotif, setAnchorNotif] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const toggleDrawer = () => {
    if (user?.role === "admin") {
      setSidebarOpen(prev => !prev);
    }
  };

  const handleLogout = () => {
    console.log("User logged out");
    setAnchorUser(null);
    signOut(Auth)
    navigate("/signup");
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          px: 2,
          pt: 2,
          pb: 2,
          backgroundColor: "rgb(245, 245, 220);",
          color: "black",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box display="flex" alignItems="center" sx={{ gap: 1 }}>
            {user?.role === "admin" && (
              <IconButton color="inherit" edge="start" onClick={toggleDrawer} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
            )}
            <Button onClick={() => navigate("/")} color="inherit" sx={{ textTransform: "none" }}>
              <Box display="flex" alignItems="center">
                <AutoStoriesIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h5">ReadRover</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Student Portal
                  </Typography>
                </Box>
              </Box>
            </Button>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            <IconButton onClick={(e) => setAnchorNotif(e.currentTarget)} color="inherit">
              <NotificationsNoneIcon />
            </IconButton>
            <Menu
              anchorEl={anchorNotif}
              open={Boolean(anchorNotif)}
              onClose={() => setAnchorNotif(null)}
            >
              <MenuItem>No new notifications</MenuItem>
            </Menu>

            <IconButton onClick={(e) => setAnchorUser(e.currentTarget)} color="inherit">
              <Avatar sx={{ bgcolor: 'secondary.main' }}>
                {getInitials(`${user?.firstName || ""} ${user?.lastName || ""}` || "U")}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorUser}
              open={Boolean(anchorUser)}
              onClose={() => setAnchorUser(null)}
            >
              <MenuItem>
                <ListItemText
                  primary={`${user?.firstName || ""} ${user?.lastName || ""}`}
                  secondary={user?.email}
                />
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout}>
                <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {user?.role === "admin" && <AdminSidebar open={sidebarOpen} />}
    </>
  );
};

export default Navbar;
