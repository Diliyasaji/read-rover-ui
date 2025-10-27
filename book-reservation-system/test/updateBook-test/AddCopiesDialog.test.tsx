import React from "react";
import {
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddCopiesDialog from "../../src/features/admin/pages/dashboard/managebooks/components/AddCopiesDialog";

jest.mock("@mui/material/Snackbar", () => ({
  __esModule: true,
  default: ({ open, children }: any) =>
    open ? <div data-testid="snackbar">{children}</div> : null,
}));
jest.mock("@mui/material/Alert", () => ({
  __esModule: true,
  default: ({ children }: any) => <div role="alert">{children}</div>,
}));

jest.mock("../../src/components/common/ConfirmationModel", () => ({
  __esModule: true,
  default: (props: any) =>
    props.open ? (
      <div data-testid="mock-confirm-dialog">
        <button data-testid="confirm-btn" onClick={props.onConfirm}>
          {props.confirmText ?? "Confirm"}
        </button>
        <button onClick={props.onCancel}>Close</button>
      </div>
    ) : null,
}));

jest.mock("../../src/features/admin/services/adminService", () => ({
  getAvailableCount: jest.fn(),
  addCopiesByAdmin: jest.fn(),
}));
const { getAvailableCount, addCopiesByAdmin } = jest.requireMock(
  "../../src/features/admin/services/adminService"
);

afterEach(() => {
  jest.clearAllMocks();
});

describe("AddCopiesDialog", () => {
  beforeEach(() => {
    // Provide explicit, predictable mock results used by the component
    (getAvailableCount as jest.Mock).mockResolvedValue(7);
    // Return a shape the component will treat as success.
    // Adjust this object to match the real API shape the component checks.
    (addCopiesByAdmin as jest.Mock).mockResolvedValue({ success: true });
  });

  test("shows current available count", async () => {
    render(<AddCopiesDialog open bookId={42} onClose={jest.fn()} />);

    await waitFor(() => expect(getAvailableCount).toHaveBeenCalledWith(42));
    await waitFor(() => expect(screen.queryByRole("progressbar")).not.toBeInTheDocument());
    const nums = await screen.findAllByText(/\d+/);
    expect(nums.map((n) => n.textContent)).toContain("7");
  });
});