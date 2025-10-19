import { catalogReducer } from "../features/catalog/redux/catalogSlice";
import { superAdminReducer } from "../features/superAdmin/redux/superAdminSlice";
import { adminReducer } from "../features/admin/redux/adminSlice";
import notificationsReducer from "../../src/features/notifications/redux/notificationSlice";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/admin/redux/slice/authSlice";
import { reservationReducer } from "../features/admin/pages/dashboard/reservations/redux/slice/reservationSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  admin: adminReducer,
  catalog: catalogReducer,
  reservation: reservationReducer,
  superAdmin: superAdminReducer,
  notifications: notificationsReducer,
});

export default rootReducer;
