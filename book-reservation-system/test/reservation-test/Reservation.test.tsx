import React from "react";
import { render, screen } from "@testing-library/react";

jest.mock(
  "../../src/components/layout/navbar/Navbar",
  () => () => <div data-testid="navbar">Navbar</div>,
  { virtual: true }
);
jest.mock(
  "../../src/features/admin/pages/dashboard/reservations/components/ReservationStatusTabs",
  () => () => <div data-testid="tabs">ReservationStatusTabs</div>,
  { virtual: true }
);
jest.mock("../../src/shared/firebase/config", () => ({ Auth: {} }), { virtual: true });

import Reservations from "../../src/features/admin/pages/dashboard/reservations/Reservations";
import { renderWithProviders } from "../renderWithProviders";


function renderPage(open = false) {
  const { Wrapper } = renderWithProviders(<Reservations sidebarOpen={open} setSidebarOpen={jest.fn()} drawerWidth={240} />, {
    preloadedState: { auth: { isAuthenticated: true, user: {} }, snackbar: { open: false, message: "", severity: "info" } },
  });
  render(<Reservations sidebarOpen={open} setSidebarOpen={jest.fn()} drawerWidth={240} />, { wrapper: Wrapper });
}

test("renders navbar and tabs", () => {
  renderPage(false);
  expect(screen.getByTestId("navbar")).toBeInTheDocument();
  expect(screen.getByTestId("tabs")).toBeInTheDocument();
});

test("adds open class when sidebarOpen is true", () => {
  renderPage(true);
  const main = document.querySelector(".reservationsMain") as HTMLElement;
  expect(main.classList.contains("reservationsMain-open")).toBe(true);
});
