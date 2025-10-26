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

// test("prefills fields from initialForm", async () => {
//   renderOpen();
//   const form = await screen.findByRole("form", { name: /edit-book-form/i });
//   const utils = within(form);
//   expect(utils.getByLabelText(/ISBN/i)).toHaveValue(initialForm.Isbn);
//   expect(utils.getByLabelText(/Author/i)).toHaveValue(initialForm.author);
//   expect(utils.getByLabelText(/Title/i)).toHaveValue(initialForm.title);
// });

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

// test("submit shows confirm and calls onSubmit with trimmed payload", async () => {
//   const { onSubmit, onUpdated } = renderOpen();
//     const form = await screen.findByRole("form", { name: /edit-book-form/i });
//   const utils = within(form);

//   fireEvent.change(utils.getByLabelText(/Author/i), {
//     target: { value: "  J.K. Rowling " },
//   });
//   fireEvent.change(utils.getByLabelText(/Title/i), {
//     target: { value: "  HP3 " },
//   });

//   fireEvent.click(screen.getByRole("button", { name: /^update$/i }));
//   fireEvent.click(await screen.findByTestId("confirm-btn"));

//   await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
//   const arg = (onSubmit as jest.Mock).mock.calls[0][0];
//   expect(arg.author).toBe("J.K. Rowling");  
//   expect(arg.title).toBe("HP3");

//   expect(onUpdated).toHaveBeenCalled();
// });
