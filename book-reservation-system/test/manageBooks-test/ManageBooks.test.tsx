import { render, screen, waitFor } from "@testing-library/react";
import { renderWithProviders } from "../renderWithProviders";

jest.mock(
  "../../src/components/layout/navbar/Navbar",
  () => () => <div data-testid="navbar">Navbar</div>,
  { virtual: true }
);

jest.mock(
  "../../src/Global.Helper",
  () => ({ getSidebarWidth: () => 240 }),
  { virtual: true }
);

jest.mock(
  "../../src/service/interceptor/Interceptor",
  () => ({
    axiosInstance: {
      get: jest.fn(),
      post: jest.fn(),
      delete: jest.fn(),
      defaults: { headers: { common: {} } },
      interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
    },
  }),
  { virtual: true }
);

const adminService = {
  getBooks: jest.fn().mockResolvedValue({
    isSuccess: true,
    data: { books: [], totalPages: 1 },
  }),
  addBookCopies: jest.fn(),
  deleteBookCopies: jest.fn(),
};
jest.mock(
  "../../src/features/admin/services/adminService",
  () => adminService,
  { virtual: true }
);

import ManageBooks from "../../src/features/admin/pages/dashboard/managebooks/ManageBooks";

function renderPage() {
  const { Wrapper } = renderWithProviders(<div />, {
    preloadedState: {
      auth: { isAuthenticated: true, user: { role: "Admin" } },
      snackbar: { open: false, message: "", severity: "info", autoHideDuration: 4000 },
    },
  });
  render(<ManageBooks sidebarOpen={true} setSidebarOpen={jest.fn()} drawerWidth={0} />, { wrapper: Wrapper });
}

test("renders Navbar and triggers initial books fetch", async () => {
  renderPage();
  expect(screen.getByTestId("navbar")).toBeInTheDocument();
  await waitFor(() => expect(adminService.getBooks).toHaveBeenCalled());
});
