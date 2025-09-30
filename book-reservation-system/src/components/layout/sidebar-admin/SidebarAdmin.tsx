import React from "react";
import { useNavigate } from "react-router-dom";
import { Drawer, List, ListItemButton, ListItemText, Divider, Box } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";
import '../sidebar-admin/SidebarAdmin.css';
import { styled } from '@mui/material/styles';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)(({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    paddingTop: "100px",
    '& .MuiDrawer-paper': {
        width: drawerWidth,
        boxSizing: 'border-box',
        top: 120,
        height: 'calc(100% - 100px)',
        zIndex: theme.zIndex.appBar - 1,
        borderTop: 'none',
    },
}));

type AdminSidebarProps = {
    open: boolean;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdminSidebar: React.FC<AdminSidebarProps> = ({ open }) => {
    const navigate = useNavigate();

    return (
        <StyledDrawer
            variant="persistent"
            anchor="left"
            open={open}
            data-testid="sidebar"
        >
            <Box className="sidebar-box" >
                <List>
                    <ListItemButton onClick={() => navigate("/home")}>
                        <DashboardIcon  className="home" />
                        <ListItemText primary="Home" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/ManageBooks")}>
                        <MenuBookIcon className="home" />
                        <ListItemText primary="Manage Books" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/Reports")}>
                        <AssignmentIcon className="home" />
                        <ListItemText primary="Reports & Analytics" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/Reservations")}>
                        <AssignmentIcon className="home"  />
                        <ListItemText primary="Reservation Overview" />
                    </ListItemButton>
                </List>
                <Divider />
            </Box>
        </StyledDrawer>
    );
};

export default AdminSidebar;
