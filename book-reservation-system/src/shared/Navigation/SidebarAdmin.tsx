import React from "react";
import { useNavigate } from "react-router-dom";
import {Drawer,List,ListItemButton,ListItemText,Divider,Box} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";

import { styled } from '@mui/material/styles';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)(({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    paddingTop: "100px",
    '& .MuiDrawer-paper': {
        width: drawerWidth,
        boxSizing: 'border-box',
        top: 100, 
        height: 'calc(100% - 100px)',
        zIndex: theme.zIndex.appBar - 1,
        borderTop: 'none',
    },
}));

type AdminSidebarProps = {
    open: boolean;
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
            <Box sx={{ overflow: "auto" }}>
                <List>
                    <ListItemButton onClick={() => navigate("/")}>
                        <DashboardIcon sx={{ mr: 3 }} />
                        <ListItemText primary="Home" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/manage-books")}>
                        <MenuBookIcon sx={{ mr: 3 }} />
                        <ListItemText primary="Manage Books" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/Reports")}>
                        <AssignmentIcon sx={{ mr: 3 }} />
                        <ListItemText primary="Reports & Analytics" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/reservation-overview")}>
                        <AssignmentIcon sx={{ mr: 3 }} />
                        <ListItemText primary="Reservation Overview" />
                    </ListItemButton>
                </List>
                <Divider />
            </Box>
        </StyledDrawer>
    );
};

export default AdminSidebar;
