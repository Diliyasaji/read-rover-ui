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
  Button,
  Snackbar,
  Alert,
  Portal
} from "@mui/material";
import { Reservation } from "../../../../types/reservationTypes";
import { format } from "date-fns";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface ReservationFilterProps {
  status: string;
  page?: number;
  size?: number;
  onResults: (results: Reservation[], totalPages: number) => void;
}

export default function ReservationFilter({
  status,
  page = 1,
  size = 15,
  onResults,
}: ReservationFilterProps) {
  const [username, setUsername] = useState("");
  const [isbn, setIsbn] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "error"
  );

  const prevStatusRef = useRef(status);
  const isInitialMount = useRef(true);

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleIsbnChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    if (digitsOnly.length <= 13) {
      setIsbn(digitsOnly);
    } else {
      showSnackbar("ISBN cannot be more than 13 digits.", "error");
    }
  };

  const validateIsbn = (): boolean => {
    if (isbn && !/^\d+$/.test(isbn)) {
      showSnackbar("ISBN can only contain digits.", "error");
      return false;
    }
    if (isbn.length > 13) {
      showSnackbar("ISBN cannot be more than 13 digits.", "error");
      return false;
    }
    return true;
  };

  const validateUsername = (): boolean => {
    if (username.length > 100) {
      showSnackbar("Requested By name cannot exceed 100 characters.", "error");
      return false;
    }
    return true;
  };

  const today = format(new Date(), "yyyy-MM-dd");

  useEffect(() => {
    if (toDate && fromDate && toDate < fromDate) {
      setToDate("");
    }
  }, [fromDate]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      handleSearch(page);
    } else if (prevStatusRef.current !== status) {
      setUsername("");
      setIsbn("");
      setFromDate("");
      setToDate("");
      setSortOrder("newest");
      prevStatusRef.current = status;
      handleSearch(1);
    } else {
      handleSearch(page);
    }
  }, [status, page]);

  const handleSearch = async (currentPage = 1) => {
    try {
      const sortParam =
        sortOrder === "oldestToNewest" ? "oldestToNewest" : undefined;

      const response = await searchReservations({
        status: status.toLowerCase(),
        Username: username.trim() || undefined,
        ISBN: isbn.trim() || undefined,
        page: currentPage,
        size,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        sortOrder: sortParam,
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
          decisionDate: r.decisionDate,
          loanedDate: r.loanedDate,
          completedDate: r.completedDate,
        }));

        const totalPages =
          response.data.totalPages && response.data.totalPages > 0
            ? response.data.totalPages
            : 1;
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
    if (e.key === "Enter") {
      if (!validateIsbn() || !validateUsername()) return;
      handleSearch(1);
    }
  };

  return (
    <Box className="filterBox">
      <Box
        className="filterForm"
        display="flex"
        gap={1}
        alignItems="center"
        flexWrap="wrap"
      >
        <TextField
          label="Requested By (Name)"
          placeholder="Enter name"
          size="small"
          value={username}
          onChange={(e) => {
            if (e.target.value.length <= 100) {
              setUsername(e.target.value);
            } else {
              showSnackbar(
                "Requested By name cannot exceed 100 characters.",
                "error"
              );
            }
          }}
          onKeyDown={handleKeyDown}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  onClick={() => {
                    if (!validateUsername()) return;
                    handleSearch(1);
                  }}
                >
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
          onChange={(e) => handleIsbnChange(e.target.value)}
          onKeyDown={handleKeyDown}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  onClick={() => {
                    if (!validateIsbn() || !validateUsername()) return;
                    handleSearch(1);
                  }}
                >
                  <SearchSharpIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Date From"
            sx={{ width: 180 }}
            value={fromDate ? new Date(fromDate) : null}
            onChange={(newValue) => {
              if (!newValue) return setFromDate("");
              const formatted = format(newValue, "yyyy-MM-dd");
              if (formatted > today || (toDate && formatted > toDate)) return;
              setFromDate(formatted);
            }}
            maxDate={toDate ? new Date(toDate) : new Date(today)}
            slotProps={{
              textField: {
                size: "small",
                className: "custom-date-Picker",
              },
            }}
          />

          <DatePicker
            label="Date To"
            sx={{ width: 180 }}
            value={toDate ? new Date(toDate) : null}
            onChange={(newValue) => {
              if (!newValue) return setToDate("");
              const formatted = format(newValue, "yyyy-MM-dd");
              if (formatted > today || (fromDate && formatted < fromDate))
                return;
              setToDate(formatted);
            }}
            disabled={fromDate === today}
            minDate={fromDate ? new Date(fromDate) : undefined}
            maxDate={new Date(today)}
            slotProps={{
              textField: {
                size: "small",
                className: "custom-date-Picker",
              },
            }}
          />
        </LocalizationProvider>

        <FormControl className="dropDownComponent" size="small">
          <InputLabel id="sort-order" shrink>Sort by order</InputLabel>
          <Select
            labelId="sort-order"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            label="Sort by order"
            MenuProps={{
              PaperProps: {
                sx: { backgroundColor: "white" },
              },
            }}
          >
            <MenuItem value="newest">Newest to Oldest</MenuItem>
            <MenuItem value="oldestToNewest">Oldest to Newest</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          onClick={() => handleSearch(1)}
          startIcon={<SearchSharpIcon />}
        >
          Search
        </Button>
      </Box>
      <Portal>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={4000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          sx={{
            position: "fixed",
            zIndex: (theme) => theme.zIndex.modal + 10,
          }}
        >
          <Alert severity={snackbarSeverity}>{snackbarMessage}</Alert>
        </Snackbar>
      </Portal>
    </Box>
  );
}

