import React from "react";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import AddCopiesDialog from "../../src/features/admin/pages/dashboard/managebooks/components/AddCopiesDialog";

jest.useFakeTimers();

jest.mock("@mui/material/Snackbar", () => ({
  __esModule: true,
  default: ({ open, children }: any) =>
    open ? <div data-testid="snackbar">{children}</div> : null,
}));
jest.mock("@mui/material/Alert", () => ({
  __esModule: true,
  default: ({ children }: any) => <div role="alert">{children}</div>,
}));

jest.mock(
  "../../src/components/common/ConfirmDialog", 
  () => ({
    __esModule: true,
    default: (props: any) =>
      props.open ? (
        <div data-testid="mock-confirm-dialog">
          <button data-testid="confirm-btn" onClick={props.onConfirm}>
            {props.confirmText ?? "Confirm"}
          </button>
          <button onClick={props.onClose}>Close</button>
        </div>
      ) : null,
  })
);


jest.mock("../../src/features/admin/services/adminService", () => ({
  getAvailableCount: jest.fn(),
  addCopiesByAdmin: jest.fn(),
}));
const {
  getAvailableCount,
  addCopiesByAdmin,
} = jest.requireMock("../../src/features/admin/services/adminService");

afterEach(() => {
  jest.clearAllMocks();
});

test("shows current available count", async () => {
  (getAvailableCount as jest.Mock).mockResolvedValue(7);

  render(<AddCopiesDialog open bookId={42} onClose={jest.fn()} />);

  expect(await screen.findByText("7")).toBeInTheDocument();
});

test("confirms and calls addCopiesByAdmin; triggers onAdded and onClose", async () => {
  (getAvailableCount as jest.Mock).mockResolvedValue(3);
  (addCopiesByAdmin as jest.Mock).mockResolvedValue({
    isSuccess: true,
    data: { message: "ok", addedCount: 5 },
  });

  const onAdded = jest.fn();
  const onClose = jest.fn();

  render(
    <AddCopiesDialog open bookId={99} onClose={onClose} onAdded={onAdded} />
  );

  const input = await screen.findByRole("spinbutton", { name: /add copies/i });
  fireEvent.change(input, { target: { value: "5" } });
  fireEvent.click(screen.getByRole("button", { name: /^add$/i }));

  fireEvent.click(await screen.findByTestId("confirm-btn"));

  await waitFor(() =>
    expect(addCopiesByAdmin).toHaveBeenCalledWith(99, { addCopies: 5 })
  );
  expect(onAdded).toHaveBeenCalledWith({ message: "ok", addedCount: 5 });

  await act(async () => {
    jest.advanceTimersByTime(300);
  });
  expect(onClose).toHaveBeenCalled();
});
