import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ReservationStatusTabs from '../../src/features/admin/pages/dashboard/reservations/components/ReservationStatusTabs';

// Mock child components with correct paths
jest.mock(
  '../../src/features/admin/pages/dashboard/reservations/components/ReservationFilter',
  () => {
    return jest.fn(() => <div data-testid="reservation-filter">Filter Component</div>);
  }
);

jest.mock(
  '../../src/features/admin/pages/dashboard/reservations/components/ReservationList',
  () => {
    return jest.fn((props: any) => (
      <div data-testid="reservation-list">
        <span data-testid="tab-value">{props.currentTab}</span>
        <span data-testid="tab-message">{props.message}</span>
      </div>
    ));
  }
);

describe('ReservationStatusTabs Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the component without crashing', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  it('should render all four tabs', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByRole('tab', { name: /pending/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /approve/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /loan/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /return/i })).toBeInTheDocument();
  });

  it('should have correct tab labels', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Approve')).toBeInTheDocument();
    expect(screen.getByText('Loan')).toBeInTheDocument();
    expect(screen.getByText('Return')).toBeInTheDocument();
  });

  it('should render ReservationFilter component', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByTestId('reservation-filter')).toBeInTheDocument();
  });

  it('should render ReservationList component', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByTestId('reservation-list')).toBeInTheDocument();
  });

  it('should initialize with tab value 0 (Pending)', () => {
    render(<ReservationStatusTabs />);
    const pendingTab = screen.getByRole('tab', { name: /pending/i });
    expect(pendingTab).toHaveAttribute('aria-selected', 'true');
  });

  it('should display Pending message on initial render', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByTestId('tab-message')).toHaveTextContent('You are in Pending Reservations');
  });

  it('should update tab value when tabs are clicked', () => {
    render(<ReservationStatusTabs />);

    const approveTab = screen.getByRole('tab', { name: /approve/i });
    fireEvent.click(approveTab);
    expect(screen.getByTestId('tab-value')).toHaveTextContent('1');

    const loanTab = screen.getByRole('tab', { name: /loan/i });
    fireEvent.click(loanTab);
    expect(screen.getByTestId('tab-value')).toHaveTextContent('2');

    const returnTab = screen.getByRole('tab', { name: /return/i });
    fireEvent.click(returnTab);
    expect(screen.getByTestId('tab-value')).toHaveTextContent('3');

    const pendingTab = screen.getByRole('tab', { name: /pending/i });
    fireEvent.click(pendingTab);
    expect(screen.getByTestId('tab-value')).toHaveTextContent('0');
  });

  it('should update message correctly when switching between all tabs', () => {
    render(<ReservationStatusTabs />);

    expect(screen.getByTestId('tab-message')).toHaveTextContent('You are in Pending Reservations');

    fireEvent.click(screen.getByRole('tab', { name: /approve/i }));
    expect(screen.getByTestId('tab-message')).toHaveTextContent('You are in Approved Reservations');

    fireEvent.click(screen.getByRole('tab', { name: /loan/i }));
    expect(screen.getByTestId('tab-message')).toHaveTextContent('You are in Loaned Reservations');

    fireEvent.click(screen.getByRole('tab', { name: /return/i }));
    expect(screen.getByTestId('tab-message')).toHaveTextContent('You are in Returned Reservations');
  });

  it('should maintain tab state when components re-render', () => {
    const { rerender } = render(<ReservationStatusTabs />);
    const loanTab = screen.getByRole('tab', { name: /loan/i });
    fireEvent.click(loanTab);
    expect(screen.getByTestId('tab-value')).toHaveTextContent('2');

    rerender(<ReservationStatusTabs />);
    expect(screen.getByRole('tab', { name: /loan/i })).toHaveAttribute('aria-selected', 'true');
  });

  it('should have unique labels for all tabs', () => {
    render(<ReservationStatusTabs />);
    const tabs = screen.getAllByRole('tab');
    const labels = tabs.map(tab => tab.textContent);
    expect(new Set(labels).size).toBe(tabs.length);
  });

  it('should provide non-empty message on initial render', () => {
    render(<ReservationStatusTabs />);
    const message = screen.getByTestId('tab-message').textContent;
    expect(message).toBeTruthy();
    expect(message).not.toBe('');
  });

  it('should render exactly 4 tabs', () => {
    render(<ReservationStatusTabs />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);
  });

  it('should render both ReservationFilter and ReservationList components', () => {
    render(<ReservationStatusTabs />);
    expect(screen.getByTestId('reservation-filter')).toBeInTheDocument();
    expect(screen.getByTestId('reservation-list')).toBeInTheDocument();
  });
});
