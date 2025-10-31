import { axiosInstance } from "../../../service/interceptor/Interceptor";
import { Notification } from "../types";

export const getAllNotifications = 
async (): Promise<Notification[]> => {
    const response = await axiosInstance.get("/v1/notifications");
    return response.data?.data || [];
  };
  
export const markNotificationAsRead =
 async (id: number): Promise<void> => {
    await axiosInstance.put(`/v1/notifications/${id}/read`);
  };

export const getUnreadCount = 
async (): Promise<number> => {
  const response = await axiosInstance.get("/v1/notifications/count");
  return response.data?.data ?? 0;
};