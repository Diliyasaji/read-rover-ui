import React, { useState } from "react";
import { Box } from "@mui/material";
import '../reservations/Reservations.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
import ReservationStatusTabs from "./components/ReservationStatusTabs";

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
                sx={{
                    transition: "margin-left 0.3s ease",
                }}
            >
                <ReservationStatusTabs />
            </Box>
        </Box>
    );
};

export default Reservations;