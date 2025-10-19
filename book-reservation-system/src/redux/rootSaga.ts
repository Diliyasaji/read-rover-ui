import { adminSaga } from "../features/admin/redux/adminSaga";
import { catalogSaga } from "../features/catalog/redux/catalogSaga";
import { superAdminSaga } from "../features/superAdmin/redux/superAdminSaga";

export function* rootSaga(): Generator {
  yield* adminSaga();
  yield* catalogSaga();
  yield* superAdminSaga();
}
