import React from "react";
import { useNavigate } from "react-router-dom";
import { Drawer, List, ListItemButton, ListItemText, Divider, Box, Tooltip } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { styled } from '@mui/material/styles';
import '../sidebar-admin/SidebarAdmin.css';

const drawerWidth = 240;
const collapsedWidth = 70; // 👈 collapsed width

// Expose widths so Home can use them
export const getSidebarWidth = (open: boolean) =>
    open ? drawerWidth : collapsedWidth;

const StyledDrawer = styled(Drawer, {
    shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme, open }) => ({
    width: getSidebarWidth(open),
    flexShrink: 0,
    whiteSpace: "nowrap",
    "& .MuiDrawer-paper": {
        width: getSidebarWidth(open),
        transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
        overflowX: "hidden",
        boxSizing: "border-box",
        top: 96,
        height: "calc(100% - 97px)",
        zIndex: theme.zIndex.appBar - 1,
        borderTop: "none",
        backgroundColor: "#17262E",
    },
}));

type AdminSidebarProps = {
    open: boolean;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdminSidebar: React.FC<AdminSidebarProps> = ({ open }) => {
    const navigate = useNavigate();

    const items = [
        { text: "Home", icon: <DashboardIcon />, path: "/home" },
        { text: "Manage Books", icon: <MenuBookIcon />, path: "/ManageBooks" },
        { text: "Reports & Analytics", icon: <AssignmentIcon />, path: "/Reports" },
        { text: "Reservation Overview", icon: <AssignmentIcon />, path: "/Reservations" },
    ];

    return (
        <StyledDrawer variant="permanent" open={open}>
            <Box className="sidebar">
                <List className="sidebar-list">
                    {items.map((item, index) => (
                        <Tooltip
                            key={index}
                            title={!open ? item.text : ""}
                            placement="right"
                            arrow
                        >
                            <ListItemButton
                                onClick={() => navigate(item.path)}
                                sx={{
                                    justifyContent: open ? "initial" : "center",
                                    px: open ? 2 : 0,
                                }}
                            >
                                <Box sx={{ minWidth: 40, display: "flex", justifyContent: "center" }}>
                                    {item.icon}
                                </Box>
                                {open && <ListItemText primary={item.text} />}
                            </ListItemButton>
                        </Tooltip>
                    ))}
                </List>
                <Divider />
            </Box>
        </StyledDrawer>
    );
};

export default AdminSidebar;
