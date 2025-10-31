import React from "react";
import { render, screen } from "@testing-library/react";
import { renderWithProviders } from "../renderWithProviders";
import ProtectedRoute from "../../src/components/common/ProtectedRoutes";

jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return { ...actual, Navigate: ({ to }: { to: string }) => <div>Redirected to {to}</div> };
});

test("redirects unauthenticated users to /login", () => {
  const { Wrapper } = renderWithProviders(<ProtectedRoute><div>Secret</div></ProtectedRoute>, {
    preloadedState: { auth: { isAuthenticated: false, user: null }, snackbar: { open:false, message:"", severity:"info" } }
  });
  render(<ProtectedRoute><div>Secret</div></ProtectedRoute>, { wrapper: Wrapper });
  expect(screen.getByText(/Redirected to \/login/)).toBeInTheDocument();
});

test("renders children when authenticated", () => {
  const { Wrapper } = renderWithProviders(<ProtectedRoute><div>Secret</div></ProtectedRoute>, {
    preloadedState: { auth: { isAuthenticated: true, user: {} }, snackbar: { open:false, message:"", severity:"info" } }
  });
  render(<ProtectedRoute><div>Secret</div></ProtectedRoute>, { wrapper: Wrapper });
  expect(screen.getByText("Secret")).toBeInTheDocument();
});
