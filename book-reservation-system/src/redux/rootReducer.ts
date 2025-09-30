import { adminReducer } from "../features/admin/redux/AdminSlice";
import { catalogReducer } from "../features/catalog/redux/catalogSlice";
import { reservationReducer } from "../features/reservation/redux/reservationSlice";
import { superAdminReducer } from "../features/superAdmin/redux/superAdminSlice";

export const rootReducer = {
  
  admin: adminReducer,
  catalog: catalogReducer,
  reservation: reservationReducer,
  superAdmin: superAdminReducer,
};
export default rootReducer;
