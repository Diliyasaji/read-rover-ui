  import * as React from "react";
  import Box from "@mui/material/Box";
  import Tabs from "@mui/material/Tabs";
  import Tab from "@mui/material/Tab";
  import ReservationFilter from "./ReservationFilter";
  import ReservationList from "./ReservationList";
  import { Reservation } from "../../../../types/reservationTypes";

  const statusMap = ["Pending", "Approved", "Loaned", "completed"];

  export default function ReservationStatusTabs() {
    const [value, setValue] = React.useState(0);
    const [reservations, setReservations] = React.useState<Reservation[]>([]);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
      setReservations([]);
    };

    const getTabMessage = () => {
      switch (value) {
        case 0:
          return "You are in Pending Reservations";
        case 1:
          return "You are in Approved Reservations";
        case 2:
          return "You are in Loaned Reservations";
        case 3:
          return "You are in Returned Reservations";
        default:
          return "";
      }
    };

    return (
      <Box className="tab-content-box">
        <Tabs value={value} onChange={handleChange} className="tab-content" centered>
          <Tab label="Pending" />
          <Tab label="Approved" />
          <Tab label="Loaned" />
          <Tab label="Returned" />
        </Tabs>

        <ReservationFilter
          status={statusMap[value]}
          onResults={(results: Reservation[]) => setReservations(results)}
        />

        <ReservationList
          currentTab={value}
          message={getTabMessage()}
          reservations={reservations}
        />
      </Box>
    );
  }
