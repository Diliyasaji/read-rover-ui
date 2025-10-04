
import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import {
    AppBar, Avatar, Toolbar, Typography, Box, IconButton,
    Menu, MenuItem, Divider, ListItemText, Button
} from "@mui/material";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from '@mui/icons-material/Menu';
import { useDispatch } from "react-redux";
import { clearUser } from "../../../features/admin/redux/slice/authSlice";
import AdminSidebar from "../sidebar-admin/SidebarAdmin";
import '../navbar/Navbar.css'
import { signOut } from "firebase/auth";
import { Auth } from "../../../shared/firebase/config";
const Navbar = ({
    sidebarOpen,
    setSidebarOpen,
}: { sidebarOpen: boolean; setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [anchorUser, setAnchorUser] = useState<null | HTMLElement>(null);
    const [anchorNotif, setAnchorNotif] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const getInitials = (name: string) =>
        name.split(' ').map(n => n[0]).join('').toUpperCase();

    const toggleDrawer = () => {
        if (user?.role === "Admin") {
            setSidebarOpen(prev => !prev);
        }
    };

    const handleLogout = () => {
        console.log("User logged out");
        setAnchorUser(null);
        signOut(Auth)
        dispatch(clearUser())
        navigate("/signup");
    };

    return (
        <>
            <AppBar className="navbar-appbar" position="relative" >
                <Toolbar className="navbar-toolbar" >
                    <Box className="navbar-box" display="flex" alignItems="center" >
                        {user?.role === "Admin" && (
                            <IconButton className="navbar-menubtn" color="inherit" edge="start" onClick={toggleDrawer} data-testid="menu-button">
                                <MenuIcon fontSize="large" />
                            </IconButton>
                        )}
                        <Button className="title-button" onClick={() => navigate("/home")} color="inherit" >
                            <Box display="flex" alignItems="center">
                                <AutoStoriesIcon className="title-icon" />


                                <Box className="title-box" >
                                    <Typography variant="h5" className="title" data-testid="title-button" >ReadRover</Typography>
                                    <Typography variant="body2" color="text.light" sx={{ mt: -0.5 }} >
                                        {user?.role === "Admin" ? "Admin Portal" : "Reader Portal"}
                                    </Typography>
                                </Box>
                            </Box>
                        </Button>
                    </Box>

                    <Box display="flex" alignItems="center" gap={2}>
                        <IconButton onClick={(e) => setAnchorNotif(e.currentTarget)} color="inherit" data-testid="notif-button">
                            <NotificationsNoneIcon sx={{ fontSize: 38 }} />
                        </IconButton>
                        <Menu
                            anchorEl={anchorNotif}
                            open={Boolean(anchorNotif)}
                            onClose={() => setAnchorNotif(null)}
                            className="notification-menu"
                            sx={{ color: "#ffebdb" }}
                        >
                            <MenuItem sx={{ color: "#ffebdb" }} >No new notifications</MenuItem>
                        </Menu>

                        <IconButton  onClick={(e) => setAnchorUser(e.currentTarget)} data-testid="profile-button">
                            <Avatar className="avatar" >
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
                                    slotProps={{
                                        primary: {
                                            sx: { color: "#ffebdb" },
                                        },
                                        secondary: {
                                            sx: { color: "#ffebdb" },
                                        },
                                    }}
                                />
                            </MenuItem>

                            <Divider />
                            <MenuItem onClick={handleLogout}  sx={{ color: "#ffebdb" }  }>
                                <LogoutIcon  className="logout" fontSize="small" />
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>
            {user?.role === "Admin" && (
                <AdminSidebar open={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            )}
        </>
    );
};

export default Navbar;
