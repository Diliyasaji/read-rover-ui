import { render, screen, fireEvent, waitFor } from "@testing-library/react";

jest.mock(
    "../../src/service/interceptor/Interceptor",
  () => ({
      axiosInstance: {
          get: jest.fn(),
          post: jest.fn(),
          defaults: { headers: { common: {} } },
          interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
        },
        axiosInstanceReservation: {
            get: jest.fn(),
            post: jest.fn(),
            defaults: { headers: { common: {} } },
            interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
        },
    setAuthToken: jest.fn(),
  }),
  { virtual: true }
);
export const searchReservations = jest.fn();

jest.mock(
    "../../src/features/admin/services/reservationService",
    () => ({ searchReservations }),
    { virtual: true }
);
jest.mock(
    "../../src/Global.Helper",
    () => ({ }),
    { virtual: true }
);

function ok() {
    render(<ReservationFilter status="Approved" onResults={jest.fn()} />);
}
import ReservationFilter from "../../src/features/admin/pages/dashboard/reservations/components/ReservationFilter";

test("sort oldestToNewest sets sortOrder", async () => {
  ok();

  const select = screen.getByRole("combobox");
  fireEvent.mouseDown(select);

  const opt = await screen.findByRole("option", { name: /Oldest to Newest/i });
  fireEvent.click(opt);

  await waitFor(() =>
    expect(screen.queryByRole("option", { name: /Oldest to Newest/i }))
      .not.toBeInTheDocument()
  );

  fireEvent.click(screen.getByRole("button", { name: /Search/i }));

  await waitFor(() => expect(searchReservations).toHaveBeenCalled());
  expect(searchReservations.mock.calls.pop()![0].sortOrder).toBe("oldestToNewest");
});

test("status change resets inputs and searches page 1", async () => {
  ok();
  await waitFor(() => expect(searchReservations).toHaveBeenCalled());

  searchReservations.mockClear();
  render(<ReservationFilter status="Loaned" onResults={jest.fn()} />);

  await waitFor(() => expect(searchReservations).toHaveBeenCalled());
  const args = searchReservations.mock.calls.pop()![0];
  expect(args.page).toBe(1);
});
test("clicking Search triggers search with current inputs", async () => {
  ok();

  fireEvent.click(screen.getByRole("button", { name: /Search/i }));

  await waitFor(() => expect(searchReservations).toHaveBeenCalled());
  const args = searchReservations.mock.calls.pop()![0];
  expect(args.status).toBe("approved");
});