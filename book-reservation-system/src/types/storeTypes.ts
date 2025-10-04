// Minimal shared types for placeholder reducers/sagas

export type Action<T = unknown> = {
  type: string;
  payload?: T;
};

export type Reducer<S, A extends Action = Action> = (state: S | undefined, action: A) => S;

export type Saga = () => Generator;

// Example state types
export type CatalogState = {
  items: unknown[];
};
export type ReservationState = {
  list: unknown[];
};