import React from "react";
import { Box, Paper } from "@mui/material";
import '../reports/reports.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
interface ReportsProps {
    sidebarOpen: boolean;
    drawerWidth: number;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

}


const Reports: React.FC<ReportsProps> = ({ sidebarOpen, drawerWidth, setSidebarOpen }) => {
    return (
        <>
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Box
                component="main"
                className={`reports-main ${sidebarOpen ? 'reports-main-open' : ''}`}

            >
                <Paper className="reports-paper" sx={{ p: 4 }}>
                    <h1 className="reports-heading">Welcome to ReadRover!</h1>
                    <p className="reports-paragraph">This is your admin Reports portal.</p>

                </Paper>
            </Box>
        </>
    );
};

export default Reports;
