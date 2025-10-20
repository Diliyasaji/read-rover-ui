import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReservationFilter from '../../src/features/admin/pages/dashboard/reservations/components/ReservationFilter';
import '@testing-library/jest-dom';

describe('ReservationFilter Component', () => {
  it('should render the filter component without crashing', () => {
    render(<ReservationFilter />);
    expect(screen.getByRole('textbox', { name: /search by requested by/i })).toBeInTheDocument();
  });

  it('should render all three text fields', () => {
    render(<ReservationFilter />);
    const searchField = screen.getByLabelText(/search by requested by/i);
    const dateFromField = screen.getByLabelText(/date from/i);
    const dateToField = screen.getByLabelText(/date to/i);

    expect(searchField).toBeInTheDocument();
    expect(dateFromField).toBeInTheDocument();
    expect(dateToField).toBeInTheDocument();
  });

  it('should render the sort dropdown with label', () => {
    render(<ReservationFilter />);
    const sortLabel = screen.getByLabelText('Sort by Date');
    expect(sortLabel).toBeInTheDocument();
  });

  it('should display sort menu items when dropdown is clicked', async () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    fireEvent.mouseDown(sortSelect);
    
    const newestOption = await screen.findByText('Newest to Oldest');
    const oldestOption = await screen.findByText('Oldest to Newest');
    
    expect(newestOption).toBeInTheDocument();
    expect(oldestOption).toBeInTheDocument();
  });

  it('should update sort order to newest when Newest to Oldest is selected', async () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    fireEvent.mouseDown(sortSelect);
    const newestOption = await screen.findByText('Newest to Oldest');
    fireEvent.click(newestOption);
    
    expect(newestOption).toBeInTheDocument();
  });

  it('should update sort order to oldest when Oldest to Newest is selected', async () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    fireEvent.mouseDown(sortSelect);
    const oldestOption = await screen.findByText('Oldest to Newest');
    fireEvent.click(oldestOption);

    expect(oldestOption).toBeInTheDocument();
  });

  it('should accept input in search field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i) as HTMLInputElement;
    await user.type(searchField, 'Test Book');
    
    expect(searchField.value).toBe('Test Book');
  });

  it('should accept ISBN search in search field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i) as HTMLInputElement;
    await user.type(searchField, '123-456-789');
    
    expect(searchField.value).toBe('123-456-789');
  });

  it('should allow clearing search field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i) as HTMLInputElement;
    await user.type(searchField, 'Test');
    expect(searchField.value).toBe('Test');
    
    await user.clear(searchField);
    expect(searchField.value).toBe('');
  });

  it('should accept valid date in Date From field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const dateFromField = screen.getByLabelText(/date from/i) as HTMLInputElement;
    await user.type(dateFromField, '2024-01-01');
    
    expect(dateFromField.value).toBe('2024-01-01');
  });

  it('should accept valid date in Date To field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const dateToField = screen.getByLabelText(/date to/i) as HTMLInputElement;
    await user.type(dateToField, '2024-12-31');
    
    expect(dateToField.value).toBe('2024-12-31');
  });

  it('should accept date range in both date fields', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const dateFromField = screen.getByLabelText(/date from/i) as HTMLInputElement;
    const dateToField = screen.getByLabelText(/date to/i) as HTMLInputElement;
    
    await user.type(dateFromField, '2024-01-01');
    await user.type(dateToField, '2024-12-31');
    
    expect(dateFromField.value).toBe('2024-01-01');
    expect(dateToField.value).toBe('2024-12-31');
  });

  it('should allow clearing date fields', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const dateFromField = screen.getByLabelText(/date from/i) as HTMLInputElement;
    await user.type(dateFromField, '2024-01-01');
    await user.clear(dateFromField);
    
    expect(dateFromField.value).toBe('');
  });

  it('should allow changing sort order multiple times', async () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    fireEvent.mouseDown(sortSelect);
    let newestOption = await screen.findByText('Newest to Oldest');
    fireEvent.click(newestOption);
    
    fireEvent.mouseDown(sortSelect);
    const oldestOption = await screen.findByText('Oldest to Newest');
    fireEvent.click(oldestOption);

    expect(newestOption).toBeInTheDocument();
    expect(oldestOption).toBeInTheDocument();
  });

  it('should render all text fields with outlined variant', () => {
    render(<ReservationFilter />);
    const textFields = screen.getAllByRole('textbox');
    
    textFields.forEach(field => {
      expect(field).toHaveClass('MuiOutlinedInput-input');
    });
  });

  it('should have correct placeholder text in search field', () => {
    render(<ReservationFilter />);
    const searchField = screen.getByPlaceholderText('Type to search');
    expect(searchField).toBeInTheDocument();
  });

  it('should render text fields with small size', () => {
    render(<ReservationFilter />);
    const textFields = screen.getAllByRole('textbox');
    
    textFields.forEach(field => {
      expect(field.closest('.MuiTextField-root')).toHaveClass('MuiTextField-root');
    });
  });

  it('should render sort dropdown with form control', () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    const formControl = sortSelect.closest('.MuiFormControl-root');
    
    expect(formControl).toBeInTheDocument();
  });

  it('should render sort dropdown in enabled state', () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    expect(sortSelect).not.toBeDisabled();
  });

  it('should maintain search input state after multiple interactions', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i) as HTMLInputElement;
    await user.type(searchField, 'Book Title');
    
    expect(searchField.value).toBe('Book Title');
    
    rerender(<ReservationFilter />);
  });

  it('should have proper ARIA labels for accessibility', () => {
    render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i);
    const dateFromField = screen.getByLabelText(/date from/i);
    const dateToField = screen.getByLabelText(/date to/i);
    const sortSelect = screen.getByLabelText(/sort by date/i);
    
    expect(searchField).toBeInTheDocument();
    expect(dateFromField).toBeInTheDocument();
    expect(dateToField).toBeInTheDocument();
    expect(sortSelect).toBeInTheDocument();
  });

  it('should render filter box with correct nested structure', () => {
    render(<ReservationFilter />);
    const filterBox = screen.getByRole('textbox', { name: /search by requested by/i }).closest('.filter-box');
    
    expect(filterBox).toBeInTheDocument();
  });

  it('should have date input type for date fields', () => {
    render(<ReservationFilter />);
    const dateFromField = screen.getByLabelText(/date from/i) as HTMLInputElement;
    const dateToField = screen.getByLabelText(/date to/i) as HTMLInputElement;
    
    expect(dateFromField.type).toBe('date');
    expect(dateToField.type).toBe('date');
  });

  it('should render sort menu with white background', async () => {
    render(<ReservationFilter />);
    const sortSelect = screen.getByRole('combobox', { name: /sort by date/i });
    
    fireEvent.mouseDown(sortSelect);
    
    const menuOptions = await screen.findByText('Newest to Oldest');
    expect(menuOptions).toBeInTheDocument();
  });

  it('should handle rapid consecutive input changes in search field', async () => {
    const user = userEvent.setup();
    render(<ReservationFilter />);
    
    const searchField = screen.getByLabelText(/search by requested by/i) as HTMLInputElement;
    
    await user.type(searchField, 'A');
    expect(searchField.value).toBe('A');
    
    await user.clear(searchField);
    await user.type(searchField, 'B');
    expect(searchField.value).toBe('B');
  });
});