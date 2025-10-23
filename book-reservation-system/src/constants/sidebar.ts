export const collapsedWidth = 70;
export const drawerWidth = 240;
export const getSidebarWidth = (open: boolean) =>
    open ? drawerWidth : collapsedWidth;
