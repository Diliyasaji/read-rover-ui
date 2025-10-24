import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ReservationList from '../../src/features/admin/pages/dashboard/reservations/components/ReservationList';
import { ReservationStatus } from '../../src/features/admin/types/adminTypes';
import '@testing-library/jest-dom';

// Mock ReservationCard
jest.mock(
  '../../src/features/admin/pages/dashboard/reservations/components/ReservationCard',
  () => ({
    __esModule: true,
    default: jest.fn((props: any) => (
      <div data-testid="reservation-card">
        <span data-testid={`bookname-${props.bookName}`}>{props.bookName}</span>
        <span data-testid={`username-${props.username}`}>{props.username}</span>
        <span data-testid={`isbn-${props.isbn}`}>{props.isbn}</span>
        <button
          data-testid={`approve-btn`}
          onClick={props.onApprove}
          disabled={!props.onApprove}
        >
          Approve
        </button>
        <button
          data-testid={`loaned-btn`}
          onClick={props.onLoaned}
          disabled={!props.onLoaned}
        >
          Loaned
        </button>
        <button
          data-testid={`return-btn`}
          onClick={props.onReturn}
          disabled={!props.onReturn}
        >
          Return
        </button>
      </div>
    )),
  })
);

describe('ReservationList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the component without crashing', () => {
    render(<ReservationList currentTab={0} message="" />);
    const cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('should render reservation cards when reservations exist', () => {
    render(<ReservationList currentTab={0} message="" />);
    const cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('should render 1 reservation card for tab 1 (Pending)', () => {
    render(<ReservationList currentTab={1} message="" />);
    const cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBe(1);
  });

  it('should render 2 reservation cards for tab 2 (Loaned)', () => {
    render(<ReservationList currentTab={2} message="" />);
    const cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBe(2);
  });

  it('should render 2 reservation cards for tab 3 (Returned)', () => {
    render(<ReservationList currentTab={3} message="" />);
    const cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBe(2);
  });

  it('should display first reservation data correctly', () => {
    render(<ReservationList currentTab={0} message="" />);
    expect(screen.getByTestId('bookname-The Book of Ichigo Ichie')).toBeInTheDocument();
    expect(screen.getByTestId('username-Jane Smith')).toBeInTheDocument();
    expect(screen.getByTestId('isbn-978-4027444122')).toBeInTheDocument();
  });

  it('should display second reservation data correctly', () => {
    render(<ReservationList currentTab={0} message="" />);
    expect(screen.getByTestId("bookname-Harry Potter and the Sorcerer’s Stone")).toBeInTheDocument();
    expect(screen.getByTestId('username-Alice Williams')).toBeInTheDocument();
    expect(screen.getByTestId('isbn-978-1634968234')).toBeInTheDocument();
  });

  it('should provide onApprove callback for pending tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Pending} message="" />);
    const approveBtn = screen.getAllByTestId('approve-btn')[0];
    expect(approveBtn).not.toBeDisabled();
  });

  it('should provide onLoaned callback for loaned tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Loaned} message="" />);
    const loanedBtn = screen.getAllByTestId('loaned-btn')[0];
    expect(loanedBtn).not.toBeDisabled();
  });

  it('should provide onReturn callback for returned tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Returned} message="" />);
    const returnBtn = screen.getAllByTestId('return-btn')[0];
    expect(returnBtn).not.toBeDisabled();
  });

  it('should trigger alert when approve button clicked for pending tab', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    render(<ReservationList currentTab={ReservationStatus.Pending} message="" />);
    fireEvent.click(screen.getAllByTestId('approve-btn')[0]);
    expect(alertSpy).toHaveBeenCalledWith('The Book of Ichigo Ichie accepted!');
    alertSpy.mockRestore();
  });

  it('should trigger alert when loaned button clicked for loaned tab', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    render(<ReservationList currentTab={ReservationStatus.Loaned} message="" />);
    fireEvent.click(screen.getAllByTestId('loaned-btn')[0]);
    expect(alertSpy).toHaveBeenCalledWith('The Book of Ichigo Ichie marked as loaned!');
    alertSpy.mockRestore();
  });

  it('should trigger alert when return button clicked for returned tab', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    render(<ReservationList currentTab={ReservationStatus.Returned} message="" />);
    fireEvent.click(screen.getAllByTestId('return-btn')[0]);
    expect(alertSpy).toHaveBeenCalledWith('The Book of Ichigo Ichie returned!');
    alertSpy.mockRestore();
  });

  it('should not provide onApprove for loaned tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Loaned} message="" />);
    const approveBtn = screen.getAllByTestId('approve-btn')[0];
    expect(approveBtn).toBeDisabled();
  });

  it('should not provide onLoaned for pending tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Pending} message="" />);
    const loanedBtn = screen.getAllByTestId('loaned-btn')[0];
    expect(loanedBtn).toBeDisabled();
  });

  it('should not provide onReturn for pending tab', () => {
    render(<ReservationList currentTab={ReservationStatus.Pending} message="" />);
    const returnBtn = screen.getAllByTestId('return-btn')[0];
    expect(returnBtn).toBeDisabled();
  });

  it('should update card display when currentTab changes from 1 to 2', () => {
    const { rerender } = render(<ReservationList currentTab={1} message="" />);
    let cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBe(1);

    rerender(<ReservationList currentTab={2} message="" />);
    cards = screen.getAllByTestId('reservation-card');
    expect(cards.length).toBe(2);
  });
});
