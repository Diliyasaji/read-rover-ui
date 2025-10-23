import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { searchReservations } from "../../../../services/reservationService";
import SearchSharpIcon from "@mui/icons-material/SearchSharp";
import {
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { Reservation } from "../../../../types/reservationTypes";

interface ReservationFilterProps {
  status: string;
  onResults: (results: Reservation[]) => void;
}

export default function ReservationFilter({ status, onResults }: ReservationFilterProps) {
  const [sortOrder, setSortOrder] = useState("newest");
  const [username, setUsername] = useState("");
  const [isbn, setIsbn] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  useEffect(() => {
    if (status) {
      handleSearch();
    }
  }, [status]);
  const handleSearch = async () => {
    try {
      const params = {
        Status: status.toLowerCase(),
        Username: username.trim() || undefined,
        ISBN: isbn.trim() || undefined,
        page: 1,
        size: 15,
      };

      const response = await searchReservations(params);

      if (response?.isSuccess && response.data?.reservations) {
        const formatted = response.data.reservations.map((r: any) => ({
          id: r.id,
          bookId: r.bookId,
          bookCopyId: r.bookCopyId,
          coverImageUrl: r.coverImageUrl,
          bookTitle: r.bookTitle,
          isbn: r.isbn,
          userFirstName: r.userFirstName,
          userLastName: r.userLastName,
          createdDate: r.createdDate,
          beforeImageUrl: r.beforeImageUrl,
          afterImageUrl: r.afterImageUrl,
        }));
        onResults(formatted);
      } else {
        onResults([]);
      }
    } catch (error) {
      console.error("Error while searching reservations:", error);
      onResults([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <Box className="filter-box">
      <Box className="filter-form" display="flex" gap={2} alignItems="center" flexWrap="wrap">
        <TextField
          label="Requested By (Name)"
          placeholder="Enter name"
          variant="outlined"
          size="small"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton edge="end" aria-label="search" onClick={handleSearch}>
                  <SearchSharpIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Search by ISBN */}
        <TextField
          label="ISBN"
          placeholder="Enter ISBN"
          variant="outlined"
          size="small"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        {/* Date Filters */}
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

        {/* Sort */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="sort-label">Sort by Date</InputLabel>
          <Select
            labelId="sort-label"
            value={sortOrder}
            label="Sort by Date"
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <MenuItem value="newest">Newest to Oldest</MenuItem>
            <MenuItem value="oldest">Oldest to Newest</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}
