import { useState } from "react";
import { DatePicker } from "../DatePicker/DateRange";

const BookingsSearchFilters = () => {
  const [dateRange, setDateRange] = useState(() => {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 2);
    return { startDate, endDate };
  });
  const formatDateToString = (date) => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    return d.toISOString().split("T")[0];
  };
  const handleDateRangeChange = (range) => {
    const { startDate, endDate } = range;

    // Update the dateRange state
    setDateRange(range);
    formatDateToString(startDate), formatDateToString(endDate);
  };
  return (
    <>
      <div className="BookingFiltersContainer">
        <div className="BookingFiltersContainerInput">
          <div className="BookingFiltersContainerInputContainerField">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              name="Search"
              placeholder="Booking Id /PNR /Booking or Hotel Confirmation"
            />
          </div>
        </div>
        <div className="BookingFiltersContainerDateRange">
          <DatePicker
            mode="range"
            onChange={handleDateRangeChange}
            value={dateRange}
          />
        </div>
      </div>
    </>
  );
};

export default BookingsSearchFilters;
