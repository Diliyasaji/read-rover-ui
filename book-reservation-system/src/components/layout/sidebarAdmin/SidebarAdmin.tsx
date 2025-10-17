import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Box,
  Tooltip,
} from "@mui/material";
import "./SidebarAdmin.css";
import { ADMIN_SIDEBAR_ITEMS, StyledDrawer } from "../../../shared/constants/constant";

type AdminSidebarProps = {
  open: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdminSidebar: React.FC<AdminSidebarProps> = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [drawerWidth, setDrawerWidth] = useState(
    window.innerWidth < 768 ? 540 : 240
  );

  useEffect(() => {
    const handleResize = () => {
      setDrawerWidth(window.innerWidth < 768 ? 540 : 240);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <StyledDrawer variant="permanent" open={open} drawerWidth={drawerWidth}>
      <Box className="sidebar">
        <List className="sidebarList">
          {ADMIN_SIDEBAR_ITEMS.map((item, index) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon; 
            return (
              <Tooltip
                key={index}
                title={!open ? item.text : ""}
                placement="right"
                arrow
              >
                <ListItemButton
                  className={`sidebar-item ${isActive ? "active" : ""}`}
                  onClick={() => navigate(item.path)}
                  sx={{
                    justifyContent: open ? "initial" : "center",
                    px: open ? 2 : 0,
                  }}
                >
                  <Box className={`sidebar-icon ${isActive ? "active" : ""}`}>
                    <Icon />
                  </Box>
                  {open && (
                    <ListItemText
                      primary={item.text}
                      className={`sidebar-text ${isActive ? "active" : ""}`}
                    />
                  )}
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
