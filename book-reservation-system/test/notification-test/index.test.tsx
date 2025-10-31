import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SnackbarContainer from "../../src/components/common/snackbarContainer";
import { renderWithProviders } from "../renderWithProviders";

jest.mock("../../src/redux/snackbar/snackbarSlice", () => ({
  hideSnackbar: () => ({ type: "snackbar/hideSnackbar" }),
}));
test("opens snackbar and closes on onClose", async () => {
  const preloaded = {
    auth: { isAuthenticated: true, user: {} },
    snackbar: { open: true, message: "Saved", severity: "success" as const, autoHideDuration: 800 },
  };
  const { Wrapper } = renderWithProviders(<SnackbarContainer />, { preloadedState: preloaded });
  render(<SnackbarContainer />, { wrapper: Wrapper });

  expect(await screen.findByText("Saved")).toBeInTheDocument();

  const alert = await screen.findByRole("alert");
  const closeBtn = alert.querySelector("button");
  if (closeBtn) fireEvent.click(closeBtn);

  await waitFor(() => expect(screen.queryByText("Saved")).not.toBeInTheDocument());
});
