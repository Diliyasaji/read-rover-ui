import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import React, { useState } from 'react';
import { searchReservations } from '../../../../services/reservationService';
import { Search } from '@mui/icons-material';
export default function ReservationFilter() {
  const [sortOrder, setSortOrder] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [status, setStatus] = useState('pending'); // Example default
  const [isbn, setIsbn] = useState(''); // Example placeholder

  const handleSearch = async () => {
    const params = {
      Status: status,
      Username: searchValue || '', // You can parse Username from searchValue if needed
      ISBN: isbn,
      FromDate: fromDate || '',
      ToDate: toDate || '',
      page: 1,
      size: 15,
    };

    console.log("Searching with params:", params);
    const response = await searchReservations(params);
    console.log("Response:", response);
  };

  const handleSortChange = (event: any) => {
    setSortOrder(event.target.value);
  };

  return (
    <Box className="filter-box">
      <Box className="filter-form">
        <TextField
          label="Search by Requested By, Book, ISBN"
          placeholder="Type to search"
          variant="outlined"
          size="small"
          className="search-button"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onBlur={handleSearch}
        />

        <TextField
          label="Date From"
          type="date"
          variant="outlined"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <TextField
          label="Date To"
          type="date"
          variant="outlined"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        <Box className="reservation-filter-wrapper">
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="sort-label">Sort by Date</InputLabel>
            <Select
              labelId="sort-label"
              value={sortOrder}
              label="Sort by Date"
              onChange={handleSortChange}
              MenuProps={{
                PaperProps: { sx: { backgroundColor: '#ffffff' } },
              }}
            >
              <MenuItem value="newest">Newest to Oldest</MenuItem>
              <MenuItem value="oldest">Oldest to Newest</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Box>
  );
}
