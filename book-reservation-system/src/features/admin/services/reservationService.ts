import { axiosInstanceReservation } from "../../../service/interceptor/ReservationInterceptor"
import { ApproveBookPayload, ReserveBookPayload } from "../types/adminTypes";

export const getAllPendingBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllPendingBooks");
    return response.data;
}
export const getAllApprovedBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllApprovedBooks");
    return response.data;
}
export const getAllLoanedBooks = async() =>{
    const response = await axiosInstanceReservation.get("/Reservation/getAllLoaned");
    return response.data;
}
export const reserveBook = async(payload:ReserveBookPayload) =>{
    const response = await axiosInstanceReservation.post("/Reservation/reserve",payload);
    return response.data
}
export const approveBook = async(payload:ApproveBookPayload) => {
    const response =await axiosInstanceReservation.put("/Reservation/approve",payload)
    return response.data
}
export const rejectBook = async(payload:ApproveBookPayload) => {
    const response =await axiosInstanceReservation.put("/Reservation/reject",payload)
    return response.data
}