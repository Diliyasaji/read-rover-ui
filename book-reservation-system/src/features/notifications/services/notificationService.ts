import { axiosInstance } from "../../../service/interceptor/Interceptor";
import { Notification } from "../types";

export const getAllNotifications = async (): Promise<Notification[]> => {
    const response = await axiosInstance.get("/notification/unread");
    return response.data?.data || [];
  };
  
export const markNotificationAsRead = async (id: number): Promise<void> => {
    await axiosInstance.put(`/notification/${id}/read`);
  }