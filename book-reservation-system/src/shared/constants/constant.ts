import { Drawer, styled } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AnalyticsIcon from '@mui/icons-material/Analytics';
export const backupCoverImg = "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg";
export const blobUrl = "https://bookreservationsystemsa.blob.core.windows.net";
export const googleUrl = "http://books.google.com";
const collapsedWidth = 70;
export const ADMIN_SIDEBAR_ITEMS = [
  { text: "Home", icon: DashboardIcon, path: "/home" },
  { text: "Manage Books", icon: MenuBookIcon, path: "/ManageBooks" },
  { text: "Reports & Analytics", icon:AnalyticsIcon , path: "/Reports" },
  { text: "Reservation Overview", icon:AssignmentIcon , path: "/Reservations" },
];

export const StyledDrawer = styled(Drawer, {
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
    height:"auto",
    zIndex: theme.zIndex.appBar - 1,
    borderTop: "none",
    backgroundColor: "#17262E",
  },
}));


export function getCoverSrc(raw?: string | null) {
  const url = (raw ?? "").trim();
  if (!url) return backupCoverImg;
  if (
    url.startsWith(googleUrl) ||
    url.startsWith(blobUrl) ||
    url.startsWith("https://") ||
    url.startsWith("http://") ||
    url.startsWith("data:image")
  ) {
    return url;
  }
  return backupCoverImg;
}
export const MAX_DESCRIPTION_LENGTH = 255;
export const MIN_TRUNCATE_LENGTH = 100;
