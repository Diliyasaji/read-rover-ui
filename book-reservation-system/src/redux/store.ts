// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { reservationReducer } from "../features/admin/pages/dashboard/reservations/redux/slice/reservationSlice";
import  authReducer from "../features/auth/redux/slice/authSlice"
export const store = configureStore({
  reducer: {
    auth: authReducer,
    reservations: reservationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
