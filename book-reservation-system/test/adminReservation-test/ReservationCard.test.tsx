import { render, screen, fireEvent } from "@testing-library/react";
import ReservationCard from "../../src/features/admin/pages/dashboard/reservations/components/ReservationCard";
import { ReservationStatus } from "../../src/features/admin/types/adminTypes";

describe("ReservationCard", () => {
  const commonProps = {
    image: "test.jpg",
    username: "John",
    bookName: "React Mastery",
    isbn: "12345",
    requestedDate: "2025-10-10",
  };

  test("renders book details correctly", () => {
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Pending} />);
    expect(screen.getByText(commonProps.bookName)).toBeInTheDocument();
    expect(screen.getByText(commonProps.username)).toBeInTheDocument();
    expect(screen.getByText(commonProps.isbn)).toBeInTheDocument();
    expect(screen.getByAltText(commonProps.bookName)).toHaveAttribute("src", commonProps.image);
  });

  test("calls onApprove when Accept button clicked for Pending tab", () => {
    const onApprove = jest.fn();
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Pending} onApprove={onApprove} />);
    fireEvent.click(screen.getByText("Accept"));
    expect(onApprove).toHaveBeenCalledTimes(1);
  });

  test("calls onLoaned when Loan button clicked for Loaned tab", () => {
    const onLoaned = jest.fn();
    // Provide afterImage to enable the button
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Loaned} onLoaned={onLoaned} afterImage="after.jpg" />);
    fireEvent.click(screen.getByText("Loan"));
    expect(onLoaned).toHaveBeenCalledTimes(1);
  });

  test("calls onReturn when Return button clicked for Returned tab", () => {
    const onReturn = jest.fn();
    // Provide afterImage to enable the button
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Returned} onReturn={onReturn} afterImage="after.jpg" />);
    fireEvent.click(screen.getByText("Return"));
    expect(onReturn).toHaveBeenCalledTimes(1);
  });

  test("buttons are disabled when image not uploaded for Loaned/Returned tabs", () => {
    const onLoaned = jest.fn();
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Loaned} onLoaned={onLoaned} />);
    const loanBtn = screen.getByText("Loan");
    expect(loanBtn).toBeDisabled();

    const onReturn = jest.fn();
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Returned} onReturn={onReturn} />);
    const returnBtn = screen.getByText("Return");
    expect(returnBtn).toBeDisabled();
  });

  test("renders correct button based on currentTab", () => {
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Pending} />);
    expect(screen.getByText("Accept")).toBeInTheDocument();

    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Loaned} />);
    expect(screen.getByText("Loan")).toBeInTheDocument();

    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Returned} />);
    expect(screen.getByText("Return")).toBeInTheDocument();
  });

  test("renders image with correct alt text", () => {
    render(<ReservationCard {...commonProps} currentTab={ReservationStatus.Pending} />);
    const img = screen.getByAltText(commonProps.bookName);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", commonProps.image);
  });
});