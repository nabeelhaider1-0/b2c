/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import {
  addMonths,
  getMonthData,
  formatDate,
  isLastViewableMonth,
} from "./dateUtils";
import "./DatePicker.css";

function Calendar({ month, selected, onSelectDate, mode, minDate }) {
  const { dates, weekDays } = getMonthData(month);

  const isSelected = (date) => {
    if (!selected) return false;
    if (mode === "single") {
      const selectedDate =
        selected instanceof Date ? selected : new Date(selected);
      return date.toDateString() === selectedDate.toDateString();
    }
    if (!selected.startDate) return false;
    const startDate = new Date(selected.startDate);
    if (!selected.endDate) {
      return date.toDateString() === startDate.toDateString();
    }
    const endDate = new Date(selected.endDate);
    return (
      date.toDateString() === startDate.toDateString() ||
      date.toDateString() === endDate.toDateString()
    );
  };

  const isInRange = (date) => {
    if (mode === "single" || !selected) return false;
    if (!selected.startDate || !selected.endDate) return false;
    const startDate = new Date(selected.startDate);
    const endDate = new Date(selected.endDate);
    return date > startDate && date < endDate;
  };

  const isRangeStart = (date) => {
    if (mode === "single" || !selected || !selected.startDate) return false;
    const startDate = new Date(selected.startDate);
    return date.toDateString() === startDate.toDateString();
  };

  const isRangeEnd = (date) => {
    if (mode === "single" || !selected || !selected.endDate) return false;
    const endDate = new Date(selected.endDate);
    return date.toDateString() === endDate.toDateString();
  };

  const isToday = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Remove time to compare dates only
    return date.toDateString() === today.toDateString();
  };
  const isPastDate = (date) => {
    const minDateTime = minDate ? new Date(minDate) : new Date();
    minDateTime.setHours(0, 0, 0, 0);
    return date < minDateTime;
  };

  return (
    <div className="calendar">
      <div className="calendar-month">
        {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </div>
      <div className="calendar-grid">
        {weekDays.map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
        {dates.map((date, index) =>
          date ? (
            <div
              key={index}
              onClick={() => !isPastDate(date) && onSelectDate(date)}
              className={`calendar-day 
                  ${isSelected(date) ? "selected" : ""} 
                  ${isInRange(date) ? "in-range" : ""}
                  ${isRangeStart(date) ? "range-start" : ""}
                  ${isRangeEnd(date) ? "range-end" : ""}
                  ${isPastDate(date) ? "disabled" : ""}
                        ${
                          isToday(date) &&
                          !isSelected(date) &&
                          !isInRange(date) &&
                          !isRangeStart(date) &&
                          !isRangeEnd(date)
                            ? "current-view"
                            : ""
                        }
                  `}
            >
              {date.getDate()}
            </div>
          ) : (
            <div key={index} className="calendar-day empty"></div>
          )
        )}
      </div>
    </div>
  );
}

export function DatePicker({ mode = "single", onChange, value, minDate }) {
  const [isOpen, setIsOpen] = useState(false);
  const datePickerRef = useRef(null);
  const [baseMonth, setBaseMonth] = useState(new Date());

  const getDefaultValue = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // If value is provided, use it
    if (value) {
      if (mode === "single") {
        const dateValue =
          value instanceof Date ? value : new Date(value.startDate);
        dateValue.setHours(0, 0, 0, 0);
        return dateValue;
      }
      return value;
    }

    // Set defaults based on mode
    if (mode === "single") {
      onChange && onChange(today); // Trigger onChange with default date
      return today;
    } else {
      const startDate = today;
      const endDate = new Date(today);
      endDate.setDate(startDate.getDate() + 3);
      return { startDate, endDate };
    }
  };

  const [selected, setSelected] = useState(getDefaultValue());

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDateSelect = (date) => {
    if (mode === "single") {
      const dateObj = new Date(date);
      setSelected(dateObj);
      onChange(dateObj);
      return;
    }

    const currentRange = selected || { startDate: null, endDate: null };

    // If no start date or already selected range, set start date
    if (
      !currentRange.startDate ||
      (currentRange.startDate && currentRange.endDate)
    ) {
      setSelected({ startDate: date, endDate: null });
      onChange({ startDate: date, endDate: null });
      return;
    }

    // If the start date and end date are the same, don't update
    if (currentRange.startDate.toDateString() === date.toDateString()) {
      return; // Prevent setting the same date as both start and end
    }

    // Handle setting the end date
    const newRange =
      date < currentRange.startDate
        ? { startDate: date, endDate: currentRange.startDate }
        : { startDate: currentRange.startDate, endDate: date };

    setSelected(newRange);
    onChange(newRange);
  };

  const getDisplayText = () => {
    if (!selected) return "Select date";
    if (mode === "single") {
      return formatDate(selected);
    }
    if (!selected.startDate) return "Select date range";
    return selected.endDate ? (
      <span>
        {formatDate(selected.startDate)}{" "}
        <i className="fas fa-arrow-right dateRangeArrow"></i>{" "}
        {formatDate(selected.endDate)}
      </span>
    ) : (
      formatDate(selected.startDate)
    );
  };

  return (
    <div className="datePicker" ref={datePickerRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="datePicker-trigger">
        <svg
          className="iconer"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_5579_111032)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.66797 1.66797C2.5634 1.66797 1.66797 2.5634 1.66797 3.66797V16.3347C1.66797 17.4392 2.5634 18.3347 3.66797 18.3347H16.3346C17.4392 18.3347 18.3346 17.4392 18.3346 16.3347V3.66797C18.3346 2.5634 17.4392 1.66797 16.3346 1.66797H3.66797ZM15.8346 8.33463H4.16797V14.8347C4.16797 15.3869 4.61568 15.8347 5.16797 15.8347H14.8346C15.3869 15.8347 15.8346 15.3869 15.8346 14.8347V8.33463Z"
              fill="currentColor"
            />
          </g>
          <defs>
            <clipPath id="clip0_5579_111032">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
        <span className="datePicker-text">{getDisplayText()}</span>
      </div>

      {isOpen && (
        <div className="datePicker-popup">
          <div className="datePicker-header">
            <button
              onClick={(e) => {
                e.preventDefault(); // Add this
                e.stopPropagation(); // Add this
                setBaseMonth((prev) => addMonths(prev, -1));
              }}
              className="nav-button"
              disabled={baseMonth <= new Date()}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault(); // Add this
                e.stopPropagation(); // Add this
                setBaseMonth((prev) => addMonths(prev, 1));
              }}
              className="nav-button"
              disabled={isLastViewableMonth(baseMonth)}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          <div className="calendars-container">
            <Calendar
              month={baseMonth}
              selected={selected}
              onSelectDate={handleDateSelect}
              mode={mode}
              minDate={minDate}
            />
            <Calendar
              month={addMonths(baseMonth, 1)}
              selected={selected}
              onSelectDate={handleDateSelect}
              mode={mode}
              minDate={minDate}
            />
          </div>
          <div className="datePicker-footer">
            <button className="done-button" onClick={() => setIsOpen(false)}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
