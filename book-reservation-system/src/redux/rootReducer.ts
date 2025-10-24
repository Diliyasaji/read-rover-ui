import { catalogReducer } from "../features/catalog/redux/catalogSlice";
import { superAdminReducer } from "../features/superAdmin/redux/superAdminSlice";
import { adminReducer } from "../features/admin/redux/adminSlice";
import notificationsReducer from "../../src/features/notifications/redux/notificationSlice";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/admin/redux/slice/authSlice";
import booksReducer from "../features/admin/pages/dashboard/home/slice/bookSlice";
import snackbarReducer from "./snackbar/snackbarSlice";

import { reservationReducer } from "../features/admin/redux/slice/reservationSlice";
const rootReducer = combineReducers({
  auth: authReducer,
  admin: adminReducer,
  catalog: catalogReducer,
  reservation: reservationReducer,
  superAdmin: superAdminReducer,
  notifications: notificationsReducer,
  books: booksReducer,
  snackbar: snackbarReducer,

});

export default rootReducer;