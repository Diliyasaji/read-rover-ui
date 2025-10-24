import React, { useEffect, useState, useRef } from "react";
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
  page?: number;
  size?: number;
  onResults: (results: Reservation[], totalPages: number) => void;
}

export default function ReservationFilter({ status, page = 1, size = 15, onResults }: ReservationFilterProps) {
  const [username, setUsername] = useState("");
  const [isbn, setIsbn] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortOrder, setSortOrder] = useState<"" | "asc">("");
  
  const prevStatusRef = useRef(status);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      handleSearch(1);
    } else if (prevStatusRef.current !== status) {
      setUsername("");
      setIsbn("");
      setFromDate("");
      setToDate("");
      setSortOrder("");
      prevStatusRef.current = status;
      handleSearch(1);
    }
  }, [status]);

  const handleSearch = async (currentPage = 1) => {
    try {
      const response = await searchReservations({
        status: status.toLowerCase(),
        Username: username.trim() || undefined,
        ISBN: isbn.trim() || undefined,
        page: currentPage,
        size,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        sortOrder: sortOrder === "" ? undefined : sortOrder,
      });

      if (response?.isSuccess && response.data?.reservations) {
        const formatted = response.data.reservations.map((r: any) => ({
          id: r.id,
          bookId: r.bookId,
          bookCopyId: r.bookCopyId,
          coverImage: r.coverImageUrl,
          bookTitle: r.bookTitle,
          isbn: r.isbn,
          userFirstName: r.userFirstName,
          userLastName: r.userLastName,
          createdDate: r.createdDate,
          beforeImage: r.beforeImageUrl,
          afterImage: r.afterImageUrl,
        }));

        const totalPages = response.data.totalPages && response.data.totalPages > 0 ? response.data.totalPages : 1;
        onResults(formatted, totalPages);
      } else {
        onResults([], 1);
      }
    } catch (error) {
      console.error("Error while searching reservations:", error);
      onResults([], 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <Box className="filterBox">
      <Box className="filterForm" display="flex" gap={2} alignItems="center" flexWrap="wrap">
        <TextField
          label="Requested By (Name)"
          placeholder="Enter name"
          size="small"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton edge="end" onClick={() => handleSearch()}>
                  <SearchSharpIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="ISBN"
          placeholder="Enter ISBN"
          size="small"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <TextField
          label="Date From"
          type="date"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <TextField
          label="Date To"
          type="date"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
        <FormControl className="dropDownComponent" size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Sort by order</InputLabel>
          <Select 
            className="dropDownComponent"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "" | "asc")}
            MenuProps={{
              PaperProps: {
                sx: {
                  backgroundColor: "white",
                },
              },
            }}
          >
            <MenuItem value="">Newest to Oldest</MenuItem>
            <MenuItem value="asc">Oldest to Newest</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}