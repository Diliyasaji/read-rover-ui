import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  within,
} from "@testing-library/react";
import UpdateBookDialog from "../../src/features/admin/pages/dashboard/managebooks/components/UpdateBookDialog";
import { uploadBookCover } from "../../src/features/admin/services/adminService";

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
  uploadBookCover: jest.fn(),
}));

const initialForm = {
  Isbn: "9781781100233",
  title: "Harry Potter and the Prisoner of Azkaban",
  author: "J.K. Rowling",
  description: "Some desc",
  category: 1,
  coverImageUrl: "existing.jpg",
};

function renderOpen(
  extraProps: Partial<React.ComponentProps<typeof UpdateBookDialog>> = {}
) {
  const onSubmit = jest.fn();
  const onUpdated = jest.fn();
  const closeEditDialog = jest.fn();
  

  const utils = render(
    <UpdateBookDialog
      open
      closeEditDialog={closeEditDialog}
      onSubmit={onSubmit}
      onUpdated={onUpdated}
      initialForm={initialForm}
      bookId={123}
      {...(extraProps as any)}
    />
  );
  return { ...utils, onSubmit, onUpdated, closeEditDialog };
}



test("uploads cover and shows success snackbar", async () => {
  (uploadBookCover as jest.Mock).mockResolvedValue("new-cover.jpg");
  renderOpen();

  const wrapperBtn = screen.getByRole("button", { name: /upload image/i });
  const fileInput = wrapperBtn.querySelector(
    'input[type="file"]'
  ) as HTMLInputElement;

  const file = new File(["dummy"], "cover.jpg", { type: "image/jpeg" });
  fireEvent.change(fileInput, { target: { files: [file] } });

  await waitFor(() => expect(uploadBookCover).toHaveBeenCalledWith(123, file));
  expect(await screen.findByText(/Cover uploaded/i)).toBeInTheDocument();
});
