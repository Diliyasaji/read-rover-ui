export type SuperAdminState = { stats: Record<string, unknown> };
const initialState: SuperAdminState = { stats: {} };

export function superAdminReducer(state: SuperAdminState = initialState): SuperAdminState {
  return state;
}
