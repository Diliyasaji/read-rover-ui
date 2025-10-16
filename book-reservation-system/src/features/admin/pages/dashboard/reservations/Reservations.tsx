import React, { useState } from "react";
import { Box } from "@mui/material";
import '../reservations/Reservations.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
import ReservationStatusTabs from "./components/ReservationStatusTabs";
import ReservationFilter from "./components/ReservationFilter";

interface ReservationsProps {
    sidebarOpen: boolean;
    drawerWidth: number;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Reservations: React.FC<ReservationsProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };
    return (
        <Box className="reservation-book-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Box
                component="main"
                className={`reservations-main ${sidebarOpen ? 'reservations-main-open' : ''}`}
            >
                <ReservationStatusTabs />
            </Box>
        </Box>
    );
};

export default Reservations;