import * as reservationService from "../../services/reservationService";
import {
  setLoading,
  setError,
  setLastResponse,
  clearLastResponse,
  setPendingReservations,
  setApprovedReservations,
} from "../slice/reservationSlice";
import {
  ChangedBookStatusLoaned,
  ChangedBookStatusReject,
  ChangedBookStatusReturned,
  ChangedBookStatusCompleted,
  Reservation,
  ChangeStatusResponse,

} from "../../types/reservationTypes";
import { changeStatusToApprove, getAllApprovedBooks, getAllPendingBooks } from "../../services/reservationService";
import { AppDispatch } from "../../../../redux/store";
import { axiosInstanceReservation } from "../../../../service/interceptor/Interceptor";
import { ApiResponse } from "../../types/adminTypes";
  

const mapReservationData = (data: any[]): Reservation[] =>
  data.map((item: any) => ({
    id: item.id,
    reservationId: item.id,
    userId: item.userId,
    bookId: item.bookId,
    userLastName: item.userLastName,
    coverImage: item.coverImage,
    username: `${item.userFirstName} ${item.userLastName}`,
    bookName: item.bookTitle,
    isbn: item.isbn || "",
    requestedDate: new Date(item.createdDate).toLocaleDateString(),
    beforeImage: item.BeforeImageUrl,
    afterImage: item.AfterImageUrl ,
    coverImageUrl: item.coverImageUrl,
    createdDate: item.createdDate,
    bookCopyId: item.bookCopyId,
    bookTitle: item.bookTitle,
    userFirstName: item.userFirstName
  }));
 export const fetchPendingReservations = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const response = await getAllPendingBooks();
    if (response?.data) {
      dispatch(setPendingReservations(mapReservationData(response.data)));
    }
  } catch (error: any) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchApprovedReservations = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const response = await getAllApprovedBooks();
    if (response?.data) {
      dispatch(setApprovedReservations(mapReservationData(response.data)));
    }
  } catch (error: any) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};



export const approveReservationThunk =
  (reservationId: number, bookId: number) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      await changeStatusToApprove({ reservationId, bookId });
      dispatch(fetchPendingReservations());
      dispatch(fetchApprovedReservations());
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const approveReservation =
  (payload: ChangedBookStatusLoaned) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusApproveToLoanedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to approve reservation"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };

export const loanReservation =
  (payload: ChangedBookStatusReturned) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusLoanedToReturnedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to loan reservation"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };


export const completeReservation =
  (payload: ChangedBookStatusCompleted) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusReturnedToCompletedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to complete reservation"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };

export const rejectReservation =
  (payload: ChangedBookStatusReject) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusRejectedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to reject reservation"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };

export const clearLastApiResponse = () => (dispatch: AppDispatch) => {
  dispatch(clearLastResponse());
};
 
