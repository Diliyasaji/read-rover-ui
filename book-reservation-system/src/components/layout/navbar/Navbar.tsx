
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
const Navbar: React.FC<{ sidebarOpen: boolean; setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>> }> = ({
    sidebarOpen,
    setSidebarOpen,
}) => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [anchorUser, setAnchorUser] = useState<null | HTMLElement>(null);
    const [anchorNotif, setAnchorNotif] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const getInitials = (name: string) =>
        name.split(' ').map(n => n[0]).join('').toUpperCase();

    const toggleDrawer = () => {
        if (localStorage.getItem("role") === "Admin") {
            setSidebarOpen(prev => !prev);
        }
    };

    const handleLogout = () => {
        dispatch(clearUser());
        signOut(Auth);
        console.log("User logged out");
        setAnchorUser(null);
        navigate("/signup");
    };

    return (
        <>
            <AppBar className="navbar-appbar" position="relative" >
                <Toolbar className="navbar-toolbar" >
                    <Box className="navbar-box" display="flex" alignItems="center" >
                        {localStorage.getItem("role") === "Admin" && (
                            <IconButton className="navbar-iconbtn" color="inherit" edge="start" onClick={toggleDrawer} >
                                <MenuIcon />
                            </IconButton>
                        )}
                        <Button className="title-button" onClick={() => navigate("/home")} color="inherit" >
                            <Box display="flex" alignItems="center">
                                <AutoStoriesIcon className="title-icon" />


                                <Box className="title-box" >
                                    <Typography variant="h5" className="title" >ReadRover</Typography>
                                    <Typography variant="body2" color="text.secondary" >
                                        {localStorage.getItem("role") === "Admin" ? "Admin Portal" : "Reader Portal"}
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
                            <Avatar className="avatar" >
                                {getInitials(`${localStorage.getItem("firstName") || ""} ${localStorage.getItem("lastName")}` || "U")}
                            </Avatar>
                        </IconButton>
                        <Menu
                            anchorEl={anchorUser}
                            open={Boolean(anchorUser)}
                            onClose={() => setAnchorUser(null)}
                        >
                            <MenuItem>
                                <ListItemText
                                    primary={`${localStorage.getItem("firstName") || ""} ${localStorage.getItem("lastName")}`}
                                    secondary={user?.email}
                                />
                            </MenuItem>
                            <Divider />
                            <MenuItem onClick={handleLogout}>
                                <LogoutIcon className="logout" fontSize="small" />
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            {localStorage.getItem("role") === "Admin" && (
                <AdminSidebar open={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            )}
        </>
    );
};

export default Navbar;
