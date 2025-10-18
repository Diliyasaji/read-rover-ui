import React from "react";
import {
  render,
  screen,
  waitFor,
  fireEvent,
  within,
} from "@testing-library/react";
import DeleteCopiesDialog from "../../src/features/admin/pages/dashboard/managebooks/components/DeleteCopiesDialog";
import {
  getCopiesForBook,
  deleteCopiesByAdmin,
} from "../../src/features/admin/services/adminService";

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
  getCopiesForBook: jest.fn(),
  deleteCopiesByAdmin: jest.fn(),
}));

const page1 = {
  isSuccess: true,
  data: {
    bookId: 42,
    page: 1,
    size: 10,
    totalItems: 2,
    items: [
      {
        id: 100,
        bookId: 42,
        bookCopyId: "COPY-1",
        isAvailable: true,
        isDeleted: false,
      },
      {
        id: 101,
        bookId: 42,
        bookCopyId: "COPY-2",
        isAvailable: true,
        isDeleted: false,
      },
    ],
  },
};

test("loads copies and deletes one selection", async () => {
  (getCopiesForBook as jest.Mock).mockResolvedValue(page1);
  (deleteCopiesByAdmin as jest.Mock).mockResolvedValue({
    isSuccess: true,
    data: { bookId: 42, requested: 1, deleted: 1, notDeletedIds: [] },
  });

  const onDeleted = jest.fn();
  render(
    <DeleteCopiesDialog
      open
      bookId={42}
      onClose={jest.fn()}
      onDeleted={onDeleted}
    />
  );

  const row1Text = await screen.findByText("COPY-1");
  expect(screen.getByText("COPY-2")).toBeInTheDocument();

  const row1Li = row1Text.closest("li")!;
  const row1Checkbox = within(row1Li).getByRole("checkbox");
  fireEvent.click(row1Checkbox);

  const deleteBtn = screen.getByRole("button", { name: /delete selected/i });
  expect(deleteBtn).toBeEnabled();
  fireEvent.click(deleteBtn);

  const confirm = await screen.findByTestId("confirm-btn");
  fireEvent.click(confirm);

  await waitFor(() =>
    expect(deleteCopiesByAdmin).toHaveBeenCalledWith(42, ["COPY-1"])
  );
  expect(onDeleted).toHaveBeenCalledWith(1);
});
