import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ReservationFilter from "./ReservationFilter";
import ReservationList from "./ReservationList";
import { Reservation } from "../../../../types/reservationTypes";
import { searchReservations } from "../../../../services/reservationService";

const statusMap = ["Pending", "Approved", "Loaned", "Completed"];

export default function ReservationStatusTabs() {
  const [currentTab, setCurrentTab] = useState(0);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [username, setUsername] = useState("");
  const [isbn, setIsbn] = useState("");

  const status = statusMap[currentTab].toLowerCase();

  const fetchReservations = async (page = 1) => {
    try {
      const response = await searchReservations({
        status: status,
        Username: username || undefined,
        ISBN: isbn || undefined,
        page,
        size: 15,
      });

      if (response?.isSuccess && response.data) {
        setReservations(response.data.reservations || []);
        setTotalPages(response.data.totalPages || 1);
        setCurrentPage(response.data.currentPage || 1);
      } else {
        setReservations([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error("Error fetching reservations:", error);
      setReservations([]);
      setTotalPages(1);
    }
  };

  useEffect(() => {
    fetchReservations(1); // Fetch when tab changes
  }, [currentTab, username, isbn]);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
    setCurrentPage(1); // Reset page
  };

  const handlePageChange = (page: number) => {
    fetchReservations(page);
  };

  const handleFilterResults = (results: Reservation[], user?: string, book?: string) => {
    setReservations(results);
    setUsername(user || "");
    setIsbn(book || "");
    setCurrentPage(1);
  };

  return (
    <Box className="tab-content-box">
      <Tabs value={currentTab} onChange={handleTabChange} centered>
        <Tab label="Pending" />
        <Tab label="Approved" />
        <Tab label="Loaned" />
        <Tab label="Completed" />
      </Tabs>

      <ReservationFilter
        status={statusMap[currentTab]}
        onResults={(results: Reservation[]) =>
          handleFilterResults(results, username, isbn)
        }
      />

      <ReservationList
        currentTab={currentTab}
        reservations={reservations}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </Box>
  );
}
