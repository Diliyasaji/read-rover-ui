import { configureStore } from '@reduxjs/toolkit';
import authReducer from "../redux/slice/AuthSlice"
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
