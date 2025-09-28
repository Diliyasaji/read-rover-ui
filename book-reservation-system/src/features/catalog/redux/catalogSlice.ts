export type CatalogState = { items: string[] };
const initialState: CatalogState = { items: [] };

export function catalogReducer(state: CatalogState = initialState): CatalogState {
  return state;
}
