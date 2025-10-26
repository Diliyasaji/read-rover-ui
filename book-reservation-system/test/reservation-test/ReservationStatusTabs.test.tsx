import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ReservationStatusTabs from "../../src/features/admin/pages/dashboard/reservations/components/ReservationStatusTabs";

let lastFilterProps: any = {};
let lastListProps: any = {};

jest.mock(
  "../../src/features/admin/pages/dashboard/reservations/components/ReservationFilter",
  () =>
    (props: any) => {
      lastFilterProps = props;
      return (
        <div data-testid="reservation-filter">
          <span data-testid="status-prop">{props.status}</span>
          <span data-testid="page-prop">{props.page}</span>
          <button
            onClick={() =>
              props.onResults([{ id: "r1", bookId: "b1" }], 5)
            }
          >
            emit-results
          </button>
        </div>
      );
    },
  { virtual: true }
);

jest.mock(
  "../../src/features/admin/pages/dashboard/reservations/components/ReservationList",
  () =>
    (props: any) => {
      lastListProps = props;
      return (
        <div data-testid="reservation-list">
          <span data-testid="res-count">{props.reservations?.length ?? 0}</span>
          <span data-testid="total-pages">{props.totalPages}</span>
          <button onClick={() => props.onPageChange(3)}>go-page-3</button>
        </div>
      );
    },
  { virtual: true }
);

function getTab(label: string) {
  return screen.getByRole("tab", { name: label });
}

describe("ReservationStatusTabs", () => {
  beforeEach(() => {
    lastFilterProps = {};
    lastListProps = {};
  });

  test("initial render → status Pending, page 1; list wired up", () => {
    render(<ReservationStatusTabs />);
    expect(getTab("Pending")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByTestId("status-prop")).toHaveTextContent("Pending");
    expect(screen.getByTestId("page-prop")).toHaveTextContent("1");
    expect(screen.getByTestId("reservation-list")).toBeInTheDocument();
  });

  test("onResults from ReservationFilter updates ReservationList props", async () => {
    render(<ReservationStatusTabs />);
    fireEvent.click(screen.getByText("emit-results"));

    await waitFor(() => {
      expect(screen.getByTestId("res-count")).toHaveTextContent("1");
      expect(screen.getByTestId("total-pages")).toHaveTextContent("5");
    });

    expect(lastListProps.reservations).toHaveLength(1);
    expect(lastListProps.totalPages).toBe(5);
  });

  test("pagination → ReservationList.onPageChange updates ReservationFilter.page", async () => {
    render(<ReservationStatusTabs />);
    fireEvent.click(screen.getByText("go-page-3"));
    await waitFor(() =>
      expect(screen.getByTestId("page-prop")).toHaveTextContent("3")
    );
    expect(lastFilterProps.page).toBe(3);
  });

  test("switching tabs updates status and resets page to 1", async () => {
    render(<ReservationStatusTabs />);
    fireEvent.click(screen.getByText("go-page-3"));
    await waitFor(() =>
      expect(screen.getByTestId("page-prop")).toHaveTextContent("3")
    );

    fireEvent.click(getTab("Approved"));
    expect(getTab("Approved")).toHaveAttribute("aria-selected", "true");

    await waitFor(() => {
      expect(screen.getByTestId("status-prop")).toHaveTextContent("Approved");
      expect(screen.getByTestId("page-prop")).toHaveTextContent("1");
    });

    expect(lastFilterProps.status).toBe("Approved");
    expect(lastFilterProps.page).toBe(1);
  });

  test("cycling through all tabs passes correct status to ReservationFilter", () => {
    render(<ReservationStatusTabs />);
    for (const status of ["Pending", "Approved", "Loaned", "Completed"]) {
      fireEvent.click(getTab(status));
      expect(screen.getByTestId("status-prop")).toHaveTextContent(status);
    }
  });
});
