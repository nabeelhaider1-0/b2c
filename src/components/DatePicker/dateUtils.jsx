export function addMonths(date, months) {
  const result = new Date(date);
  const proposedDate = new Date(date);
  proposedDate.setDate(1); // Set to 1st of month to avoid date overflow issues
  proposedDate.setMonth(proposedDate.getMonth() + months);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  today.setDate(1); // Set to 1st of month for consistent comparison

  // Calculate months from today for the proposed date
  const monthsFromToday =
    (proposedDate.getFullYear() - today.getFullYear()) * 12 +
    (proposedDate.getMonth() - today.getMonth());

  // If trying to go beyond 12 months (to show April as last month)
  if (monthsFromToday >= 12) {
    // Return March to show March-April pair
    const maxMonth = new Date(today);
    maxMonth.setDate(1); // Set date first to avoid overflow
    maxMonth.setMonth(today.getMonth() + 12); // Show March (month before April)
    return maxMonth;
  }

  // If within range, return the proposed date
  result.setDate(1); // Set date first to avoid overflow
  result.setMonth(result.getMonth() + months);
  return result;
}

export function isLastViewableMonth(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentViewMonth = new Date(date);
  currentViewMonth.setDate(1);

  // Calculate months from today
  const monthsFromToday =
    (currentViewMonth.getFullYear() - today.getFullYear()) * 12 +
    (currentViewMonth.getMonth() - today.getMonth());

  // Return true if we're at month 11 (March when April is max)
  return monthsFromToday >= 11;
}
// Add this new function to check if date is within 1 year
export function isWithinOneYear(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const oneYearFromNow = new Date(today);
  oneYearFromNow.setFullYear(today.getFullYear() + 1);

  const dateToCheck = new Date(date);
  dateToCheck.setHours(0, 0, 0, 0);

  return dateToCheck >= today && dateToCheck <= oneYearFromNow;
}

// Add this new function to check if we're at the last viewable month

// export function addMonths(date, months) {
//   const result = new Date(date);
//   const proposedDate = new Date(date);
//   proposedDate.setMonth(proposedDate.getMonth() + months);

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   // Calculate last allowed month (11 months from current)
//   const maxMonth = new Date(today);
//   maxMonth.setFullYear(today.getFullYear() + 1);
//   maxMonth.setMonth(today.getMonth());
//   maxMonth.setDate(1);

//   // Calculate months from today for comparison
//   const monthsFromToday =
//     (proposedDate.getFullYear() - today.getFullYear()) * 12 +
//     (proposedDate.getMonth() - today.getMonth());

//   // If trying to view beyond max allowed month
//   if (monthsFromToday >= 11) {
//     const lastValidStart = new Date(maxMonth);
//     lastValidStart.setMonth(maxMonth.getMonth() - 1); // Show March for March-April pair
//     return lastValidStart;
//   }

//   // If within range, return the proposed date
//   result.setMonth(result.getMonth() + months);
//   return result;
// }
export function getMonthData(month) {
  const firstDayOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
  const lastDayOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0);

  const daysInMonth = lastDayOfMonth.getDate();
  const startDay = firstDayOfMonth.getDay(); // 0 = Sunday

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dates = [];

  // 👉 Add placeholders before the 1st day so the month starts correctly
  for (let i = 0; i < startDay; i++) {
    dates.push(null);
  }

  // 👉 Fill current month days only
  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(new Date(month.getFullYear(), month.getMonth(), day));
  }

  // 👉 Add placeholders to complete 42 cells (6 full weeks)
  const totalCells = 42;
  const remaining = totalCells - dates.length;
  for (let i = 0; i < remaining; i++) {
    dates.push(null);
  }

  return { dates, weekDays };
}

// Modify formatDate to handle the 1-year restriction
export function formatDate(date) {
  if (!date) return "";
  const dateObj = typeof date === "string" ? new Date(date) : date;
  if (!(dateObj instanceof Date) || isNaN(dateObj)) return "";

  // Check if date is within valid range
  if (!isWithinOneYear(dateObj)) {
    return "";
  }

  return dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
