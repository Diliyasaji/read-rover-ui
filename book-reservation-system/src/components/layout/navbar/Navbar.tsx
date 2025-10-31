import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../../redux/store";
import {
  AppBar,
  Avatar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  ListItemText,
  Button,
  Badge,
  Popover,
} from "@mui/material";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import { clearUser } from "../../../features/admin/redux/slice/authSlice";
import AdminSidebar from "../sidebarAdmin/SidebarAdmin";
import { signOut } from "firebase/auth";
import { Auth } from "../../../shared/firebase/config";
import NotificationWrapper from "../../../features/notifications/components/NotificationWrapper";
import { UserRole } from "../../../constants/role";
import { mapRoleToEnum } from "../../../utils/roleMapper";
import { useNotifications } from "../../../features/notifications/hooks/useNotifications";
import "./Navbar.css";

const Navbar = ({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const { unreadCount } = useSelector((state: RootState) => state.notifications ?? 0);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [anchorUser, setAnchorUser] = useState<null | HTMLElement>(null);
  const [anchorNotif, setAnchorNotification] = useState<null | HTMLElement>(null);

  const { fetchNotifications, fetchUnreadCount } = useNotifications();

  useEffect(() => {
    fetchUnreadCount();
  }, []);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const toggleDrawer = () => {
    if (user && mapRoleToEnum(user.role) === UserRole.Admin) {
      setSidebarOpen((prev) => !prev);
    }
  };

  const handleLogout = () => {
    setAnchorUser(null);
    signOut(Auth);
    dispatch(clearUser());
    navigate("/login");
  };

  const handleNotificationPopoverOpen = async (event: React.MouseEvent<HTMLElement>) => {
    setAnchorNotification(event.currentTarget);
    await fetchNotifications();
  };



  const handleNotifClose = () => {
    setAnchorNotification(null);
  };

  return (
    <>
      <AppBar className="navbarAppbar">
        <Toolbar className="navbarToolbar">
          <Box className="navbar-box" display="flex" alignItems="center">
            {user && mapRoleToEnum(user.role) === UserRole.Admin && (
              <IconButton
                className="navbarMenubtn"
                color="inherit"
                edge="start"
                onClick={toggleDrawer}
                data-testid="menu-button"
              >
                <MenuIcon fontSize="large" />
              </IconButton>
            )}

            <Button
              className="titleButton"
              onClick={() => navigate("/home")}
              color="inherit"
            >
              <Box display="flex" alignItems="center">
                <AutoStoriesIcon className="titleIcon" />
                <Box className="titleBox">
                  <Typography
                    variant="h5"
                    className="title"
                    data-testid="titleButton"
                  >
                    ReadRover
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.light"
                    sx={{ mt: -0.5 }}
                  >
                    {user && mapRoleToEnum(user.role) === UserRole.Admin
                      ? "Admin Portal"
                      : "Reader Portal"}
                  </Typography>
                </Box>
              </Box>
            </Button>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            <IconButton
              onClick={handleNotificationPopoverOpen}
              color="inherit"
              data-testid="notif-button"
            >
              <Badge
                badgeContent={unreadCount}
                color="error"
              >
                <NotificationsNoneIcon sx={{ fontSize: 38 }} />
              </Badge>
            </IconButton>

            <Popover
              open={Boolean(anchorNotif)}
              anchorEl={anchorNotif}
              onClose={handleNotifClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              PaperProps={{
                className: "notificationPopover",
              }}

            >
              <NotificationWrapper />
            </Popover>

            <IconButton
              onClick={(e) => setAnchorUser(e.currentTarget)}
              data-testid="profile-button"
            >
              <Avatar className="avatar">
                {getInitials(
                  `${user?.firstName || ""} ${user?.lastName || ""}` || "U"
                )}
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
                    primary: { sx: { color: "#ffebdb" } },
                    secondary: { sx: { color: "#ffebdb" } },
                  }}
                />
              </MenuItem>

              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: "#ffebdb" }}>
                <LogoutIcon className="logout" fontSize="small" />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {user && mapRoleToEnum(user.role) === UserRole.Admin && (
        <AdminSidebar
          open={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
      )}
    </>
  );
};

export default Navbar;
