import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ReservationStatus } from "../../src/features/admin/types/reservationTypes";
import { renderWithProviders } from "../renderWithProviders";

jest.mock("../../src/shared/constants/constant", () => ({
  backupCoverImg: "/fallback.jpg",
  blobUrl: "blob:",
  googleUrl: "https://books.googleusercontent.com/",
}));

jest.mock(
  "../../src/components/common/ConfirmationModel",
  () => (p: any) => <div data-testid="confirm" data-open={String(!!p.open)} />,
  { virtual: true }
);

const changeStatusApproveToLoanedApi = jest.fn().mockResolvedValue({ isSuccess: true });
const changeStatusRejectedApi       = jest.fn().mockResolvedValue({ isSuccess: true });
const changeStatusCancelApi         = jest.fn().mockResolvedValue({ isSuccess: true });
const changeStatusLoanedToCompletedApi = jest.fn().mockResolvedValue({ isSuccess: true });
const changeStatusPendingToApproveApi  = jest.fn().mockResolvedValue({ isSuccess: true });

jest.mock(
  "../../src/features/admin/services/reservationService",
  () => ({
    changeStatusApproveToLoanedApi,
    changeStatusRejectedApi,
    changeStatusCancelApi,
    changeStatusLoanedToCompletedApi,
    changeStatusPendingToApproveApi,
  }),
  { virtual: true }
);

jest.mock("../../src/Global.Helper", () => ({ dueDateParse: () => "2025-01-31" }));

import ReservationCard from "../../src/features/admin/pages/dashboard/reservations/components/ReservationCard";

const baseProps = {
  reservationId: 1,
  bookId: 2,
  coverImage: "/not-google.jpg",
  username: "John",
  lastName: "Doe",
  bookName: "Clean Code",
  bookCopyId: "5",
  isbn: "123",
  createdDate: "2024-10-01",
  currentTab: ReservationStatus.Pending,
  beforeImage: "",
  afterImage: "",
  decisionDate: "2024-10-02",
  completedDate: "",
  loanedDate: "2024-10-01",
  onApprove: jest.fn(),
  onLoaned: jest.fn(),
  onReturn: jest.fn(),
};

function setup(override: Partial<typeof baseProps> = {}) {
  const props = { ...baseProps, ...override };
  const { Wrapper } = renderWithProviders(<div />, {
    preloadedState: {
      auth: { isAuthenticated: true, user: { role: "Admin" } },
      snackbar: { open: false, message: "", severity: "info", autoHideDuration: 4000 },
    },
  });
  return render(<ReservationCard {...props} />, { wrapper: Wrapper });
}

test("fallback image used for non-google/blob cover", () => {
  setup();
  expect((screen.getByAltText(/Book Cover/i) as HTMLImageElement).src)
    .toMatch(/\/fallback.jpg$/);
});

test("Loaned tab shows due date", () => {
  setup({ currentTab: ReservationStatus.Loaned });
  expect(screen.getByText("Due Date")).toBeInTheDocument();
  expect(screen.getByText("2025-01-31")).toBeInTheDocument();
});

test("Pending: Accept calls API", async () => {
  setup();
  fireEvent.click(screen.getByRole("button", { name: /Accept/i }));
  await waitFor(() => expect(changeStatusPendingToApproveApi).toHaveBeenCalled());
});
