import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useUser } from "../contexts/authContexts/UserContext";

import { AppBar, Avatar, Toolbar, Typography, Box, IconButton, Menu, MenuItem, Divider, ListItemText, ListItemButton, List, Button, Drawer } from "@mui/material";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from '@mui/icons-material/Menu';

// imports ...

import AdminSidebar from "./SidebarAdmin";

const Navbar: React.FC<{ sidebarOpen: boolean; setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>> }> = ({
    sidebarOpen,
    setSidebarOpen,
}) => {
    const { user } = useUser();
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
        navigate("/signup");
    };

    const handleTitleClick = () => {
        navigate("/");
    };

    const _notification = "No new notifications";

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
                            <IconButton color="inherit" edge="start" onClick={toggleDrawer} sx={{ mr: 2 }} data-testid="menu-button">
                                <MenuIcon />
                            </IconButton>
                        )}
                        <Button onClick={handleTitleClick} color="inherit" sx={{ textTransform: "none" }} data-testid="title-button">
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
                        <IconButton onClick={(e) => setAnchorNotif(e.currentTarget)} color="inherit" data-testid="notif-button">
                            <NotificationsNoneIcon />
                        </IconButton>
                        <Menu
                            anchorEl={anchorNotif}
                            open={Boolean(anchorNotif)}
                            onClose={() => setAnchorNotif(null)}
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            transformOrigin={{ vertical: "top", horizontal: "right" }}
                        >
                            <MenuItem>{_notification}</MenuItem>
                        </Menu>

                        <IconButton onClick={(e) => setAnchorUser(e.currentTarget)} color="inherit" data-testid="profile-button">
                            <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                {getInitials(user?.name || "U") /* Default to 'U' if no name */}
                            </Avatar>


                        </IconButton>
                        <Menu
                            anchorEl={anchorUser}
                            open={Boolean(anchorUser)}
                            onClose={() => setAnchorUser(null)}
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            transformOrigin={{ vertical: "top", horizontal: "right" }}
                        >
                            <MenuItem>
                                <ListItemText primary={user?.name} secondary={user?.email} />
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
