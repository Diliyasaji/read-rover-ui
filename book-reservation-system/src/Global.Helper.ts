const drawerWidth = 240;
const collapsedWidth = 70; 
export const getSidebarWidth = (open: boolean) =>
    open ? drawerWidth : collapsedWidth;