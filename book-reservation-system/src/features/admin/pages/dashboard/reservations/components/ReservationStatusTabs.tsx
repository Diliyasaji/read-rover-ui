import React, { useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ReservationFilter from "./ReservationFilter";
import ReservationList from "./ReservationList";
import { Reservation } from "../../../../types/reservationTypes";

const statusMap = ["Pending", "Approved", "Loaned", "Completed"];

export default function ReservationStatusTabs() {
  const [currentTab, setCurrentTab] = useState(0);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
    setCurrentPage(1);
  };

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleFilterResults = useCallback((results: Reservation[], pages: number) => {
    setReservations(results);
    setTotalPages(pages);
  }, []);

  return (
    <Box className="tabContentBox">
      <Tabs className="tabStatus" variant="scrollable"
        scrollButtons="auto" value={currentTab} onChange={handleTabChange} centered>
        <Tab label="Pending" />
        <Tab label="Approved" />
        <Tab label="Loaned" />
        <Tab label="Completed" />
      </Tabs>

      <ReservationFilter
        status={statusMap[currentTab]}
        page={currentPage}
        size={15}
        onResults={handleFilterResults}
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