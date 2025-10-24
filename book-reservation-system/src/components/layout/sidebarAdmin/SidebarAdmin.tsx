import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Drawer, List, ListItemButton, ListItemText, Divider, Box, Tooltip } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { styled } from "@mui/material/styles";
import './SidebarAdmin.css';
import { collapsedWidth } from "../../../constants/sidebar";
import QueryStatsIcon from '@mui/icons-material/QueryStats';
const StyledDrawer = styled(Drawer, {
  shouldForwardProp: (prop) => prop !== "open" && prop !== "drawerWidth",
})<{ open: boolean; drawerWidth: number }>(({ theme, open, drawerWidth }) => ({
  width: open ? drawerWidth : collapsedWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  "& .MuiDrawer-paper": {
    width: open ? drawerWidth : collapsedWidth,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
    boxSizing: "border-box",
    top: 88,
    height: "auto",
    zIndex: theme.zIndex.appBar - 1,
    borderTop: "none",
    backgroundColor: "#0b2633ff",
    boxShadow: "none",
  },
}));

type AdminSidebarProps = {
  open: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdminSidebar: React.FC<AdminSidebarProps> = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerWidth, setDrawerWidth] = useState(window.innerWidth < 768 ? 540 : 240);

  useEffect(() => {
    const handleResize = () => {
      setDrawerWidth(window.innerWidth < 768 ? 540 : 240);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const items = [
    { text: "Home", icon: <DashboardIcon />, path: "/home" },
    { text: "Manage Books", icon: <MenuBookIcon />, path: "/ManageBooks" },
    { text: "Reports & Analytics", icon: <QueryStatsIcon />, path: "/Reports" },
    { text: "Reservation Overview", icon: <AssignmentIcon />, path: "/Reservations" },
  ];

  return (
    <StyledDrawer variant="permanent" open={open} drawerWidth={drawerWidth}>
      <Box className="sidebar">
        <List className="sidebarList">
          {items.map((item, index) => {
            const isSelected = location.pathname === item.path; 
            return (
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
                    backgroundColor: isSelected ? "#3f4248ff" : "transparent", 
                    borderRadius: "3px"
                  }}
                >
                  <Box sx={{ minWidth: 40, display: "flex", justifyContent: "center",color:"#ffebdb" }}>
                    {item.icon}
                  </Box>
                  {open && <ListItemText primary={item.text} sx={{ color: isSelected ? "#fff" : "#ecf0f1" }} />}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
        <Divider />
      </Box>
    </StyledDrawer>
  );
};

export default AdminSidebar;
