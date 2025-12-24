/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Select from "react-select";
import "./TabsComponent.css";
import DatePicker from "react-datepicker";
import { FLIGHTS, GLOBAl } from "../../config/constants";
import FlightsCardBookings from "../My Bookings/FlightsCardBookings";
import HotelsCardBoookings from "../My Bookings/HotelsCardBoookings";
import UmrahCardBookings from "../My Bookings/UmrahCardBookings";
import FlightsHistory from "../My Bookings/FlightsHistory";
import HotelsHistory from "../My Bookings/HotelsHistory";

function CustomTabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box className="tab-content">{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function MyBookingsTabs({ activeTab }) {
  const [value, setValue] = React.useState(0);
  const [startDate, setStartDate] = React.useState(null);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const renderBookings = () => {
    switch (activeTab) {
      case "Flights":
        return <FlightsCardBookings />;
      case "Hotels":
        return <HotelsCardBoookings />;
      case "Umrah":
        return <UmrahCardBookings />;
      default:
        return (
          <>
            <FlightsCardBookings />
            <HotelsCardBoookings />
            <UmrahCardBookings />
          </>
        );
    }
  };
  const renderBookingsHistory = () => {
    switch (activeTab) {
      case "Flights":
        return <FlightsHistory />;
      case "Hotels":
        return <HotelsHistory />;
      case "Umrah":
        return <UmrahCardBookings />;
      default:
        return (
          <>
            <FlightsCardBookings />
            <HotelsCardBoookings />
            <UmrahCardBookings />
          </>
        );
    }
  };
  return (
    <Box className="refundTabsContainer">
      <Box className="refundTabsHeader">
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Upcoming" {...a11yProps(0)} />
          <Tab label="History" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div className="upcomingBookings">{renderBookings()}</div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <div className="upcomingBookings">{renderBookingsHistory()}</div>
      </CustomTabPanel>
    </Box>
  );
}
