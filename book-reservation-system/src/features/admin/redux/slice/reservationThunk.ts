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
  ChangeBookStatusRequest,
  LoanBookStatusRequest,
  CompletedBookStatusRequest,
  ReservationFilterRequest,
  Reservation,
} from "../../types/reservationTypes";
import { changeStatusToApprove, changeStatusToReject, getAllApprovedBooks, getAllPendingBooks } from "../../services/reservationService";
import { AppDispatch } from "../../../../redux/store";

const mapReservationData = (data: any[]): Reservation[] =>
  data.map((item: any) => ({
    id:item.id,
    reservationId: item.id,
    userId: item.userId,
    bookId: item.bookId,
    coverImage: item.coverImage,
    username: `${item.userFirstName} ${item.userLastName}`,
    bookName: item.bookTitle,
    isbn: item.isbn || "",
    requestedDate: new Date(item.createdDate).toLocaleDateString(),
    beforeImage: item.beforeImage || "",
    afterImage: item.afterImage || "",
    coverImageUrl: item.coverImageUrl,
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
  (payload: ChangeBookStatusRequest) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusApprovedApi(payload);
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
  (payload: ChangeBookStatusRequest) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusLoanedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to loan reservation"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };

export const completeLoanReservation =
  (payload: LoanBookStatusRequest) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeLoanCompletedApi(payload);
      if (response.isSuccess) {
        dispatch(setLastResponse(response.data || null));
      } else {
        dispatch(setError(response.message || "Failed to complete loan"));
      }
    } catch (err: any) {
      dispatch(setError(err.message || "Unknown error"));
    }
  };

export const completeReservation =
  (payload: CompletedBookStatusRequest) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await reservationService.changeStatusCompletedApi(payload);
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
  (payload: ChangeBookStatusRequest) => async (dispatch: AppDispatch) => {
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

export const rejectReservationThunk =
  (reservationId: number, bookId: number) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      await changeStatusToReject({ reservationId, bookId });
      dispatch(fetchPendingReservations());
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };
 
