// src/redux/rootSaga.ts

import { adminSaga } from "../features/admin/redux/adminSaga";
import { catalogSaga } from "../features/catalog/redux/catalogSaga";
import { reservationSaga } from "../features/reservation/redux/reservationSaga";
import { superAdminSaga } from "../features/superAdmin/redux/superAdminSaga";

export function* rootSaga(): Generator {
  // delegate to feature sagas (placeholders)

  yield* adminSaga();
  yield* catalogSaga();
  yield* reservationSaga();
  yield* superAdminSaga();
}
