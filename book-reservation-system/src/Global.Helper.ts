const drawerWidth = 240;
export const collapsedWidth = 70; 
export const getSidebarWidth = (open: boolean) =>
    open ? drawerWidth : collapsedWidth;

export const dueDateParse = (dateStr: string | null | undefined, days: number): string | null => {
  if (!dateStr) return null;

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return null;

  const newDate = new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
  return newDate.toISOString().slice(0, 10); 
};