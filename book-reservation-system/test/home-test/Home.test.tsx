import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

jest.mock(
  "../../src/components/layout/navbar/Navbar",
  () => () => <div data-testid="navbar">Navbar</div>,
  { virtual: true }
);
let lastBrowseProps: any = {};
jest.mock(
  "../../src/features/admin/pages/dashboard/home/components/BrowseCatalog",
  () => (props: any) => { lastBrowseProps = props; return <div data-testid="browse-catalog">BrowseCatalog</div>; },
  { virtual: true }
);
jest.mock(
  "../../src/features/admin/pages/dashboard/home/components/FilterPopover",
  () => () => <div data-testid="filter-popover">FilterPopover</div>,
  { virtual: true }
);
jest.mock("../../src/Global.Helper", () => ({ getSidebarWidth: () => 240 }), { virtual: true });
jest.mock("../../src/shared/firebase/config", () => ({ Auth: {} }), { virtual: true });

import HomePage from "../../src/features/admin/pages/dashboard/home/Home";
import { renderWithProviders } from "../renderWithProviders";


beforeEach(() => { (window as any).innerWidth = 1024; lastBrowseProps = {}; });

function renderHome({ role = "Admin", sidebarOpen = false } = {}) {
  const { Wrapper } = renderWithProviders(<HomePage sidebarOpen={sidebarOpen} setSidebarOpen={jest.fn()} />, {
    preloadedState: { auth: { isAuthenticated: true, user: { role } }, snackbar: { open: false, message: "", severity: "info" } },
  });
  render(<HomePage sidebarOpen={sidebarOpen} setSidebarOpen={jest.fn()} />, { wrapper: Wrapper });
}

test("renders navbar, search, filter, and BrowseCatalog", () => {
  renderHome();
  expect(screen.getByTestId("navbar")).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Search books by title/i)).toBeInTheDocument();
  expect(screen.getByTestId("filter-popover")).toBeInTheDocument();
  expect(screen.getByTestId("browse-catalog")).toBeInTheDocument();
});

test("Enter trims and passes query to BrowseCatalog", () => {
  renderHome();
  const input = screen.getByPlaceholderText(/Search books by title/i);
  fireEvent.change(input, { target: { value: "  Clean Code  " } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(lastBrowseProps.searchQuery).toBe("Clean Code");
});
