import React from "react";
import { Box, Paper } from "@mui/material";
import '../reservations/reservations.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
interface ReservationsProps {
    sidebarOpen: boolean;
    drawerWidth: number;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;


}

const NAVBAR_HEIGHT = 64;

const Reservations: React.FC<ReservationsProps> = ({ sidebarOpen, drawerWidth, setSidebarOpen }) => {
    return (
        <>
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Box
                component="main"
                className={`reservations-main ${sidebarOpen ? 'reservations-main-open' : ''}`}

            >
                <Paper className="reservations-paper">
                    <h1 className="reservations-heading">Welcome to ReadRover!</h1>
                    <p className="reservations-paragraph">This is your admin Reservation Managment portal</p>

                </Paper>
            </Box>
        </>
    );
};

export default Reservations;
