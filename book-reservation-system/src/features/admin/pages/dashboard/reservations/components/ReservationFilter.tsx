import React, { ChangeEvent, ReactNode, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { searchReservations } from "../../../../services/reservationService";
import SearchSharpIcon from "@mui/icons-material/SearchSharp";
import { FormControl, IconButton, InputAdornment, InputLabel, MenuItem, Select } from "@mui/material";
import { Reservation } from "../../../../types/reservationTypes";

interface ReservationFilterProps {
  status: string; // e.g., 'Pending', 'Approved', etc.
  onResults: (results: Reservation[]) => void;
}

export default function ReservationFilter({ status, onResults }: ReservationFilterProps) {
  const [sortOrder, setSortOrder] = useState("newest");
  const [searchValue, setSearchValue] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleSearch = async () => {
    let usernameParam = "";
    let isbnParam = "";

    if (/^\d+$/.test(searchValue.trim())) {
      isbnParam = searchValue.trim();
    } else {
      usernameParam = searchValue.trim();
    }

    // 🔹 Build params dynamically (don’t include ToDate if not provided)
    const params: Record<string, any> = {
      Status: status,
      Username: usernameParam,
      ISBN: isbnParam,
      FromDate: fromDate || "",
      page: 1,
      size: 15,
      SortOrder: sortOrder,
    };

    if (toDate) {
      params.ToDate = toDate; // only add if user selected a date
    }

    // try {
    //   const response = await searchReservations(params);

    //   if (response?.isSuccess && response.data?.reservations) {
    //     const formattedReservations = response.data.reservations.map((r: any) => ({
    //       username: r.username.split("@")[0], // Only before @
    //       bookName: r.bookTitle,
    //       isbn: r.isbn,
    //       requestedDate: r.createdAt.split("T")[0], // Only date
    //       image: r.coverImageUrl,
    //     }));

    //     onResults(formattedReservations); // send results to ReservationList
    //   } else {
    //     onResults([]);
    //   }
    // } catch (error) {
    //   console.error(" Error while searching reservations:", error);
    //   onResults([]);
    // }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  function handleSortChange(event: ChangeEvent<Omit<HTMLInputElement, "value"> & { value: string; }> | (Event & { target: { value: string; name: string; }; }), child: ReactNode): void {
    throw new Error("Function not implemented.");
  }

  return (
    <Box className="filter-box">
      <Box className="filter-form">
        <TextField
          label="Search by Requested By, ISBN"
          placeholder="Type and press Enter"
          variant="outlined"
          size="small"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-button"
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

        <TextField
          label="Date From"
          type="date"
          variant="outlined"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <TextField
          label="Date To"
          type="date"
          variant="outlined"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          onKeyDown={handleKeyDown}
        />
                        <Box className="reservation-filter-wrapper">
                    <FormControl size="small" sx={{ minWidth: 180 }}  >
                        <InputLabel id="sort-label">Sort by Date</InputLabel>
                        <Select
                            labelId="sort-label"
                            value={sortOrder}
                            label="Sort by Date"
                            onChange={handleSortChange}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        backgroundColor: '#ffffff',
                                    },
                                },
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
