export type ReservationState = { list: string[] };
const initialState: ReservationState = { list: [] };

export function reservationReducer(state: ReservationState = initialState): ReservationState {
  return state;
}
