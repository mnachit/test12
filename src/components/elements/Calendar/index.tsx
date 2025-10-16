import React, { useEffect } from 'react'
import { DateRangePicker } from 'react-date-range'
import 'react-date-range/dist/styles.css' // main style file
import 'react-date-range/dist/theme/default.css' // theme css file

const formatDate = (date) => {
  if (!date) return ''; // return empty string if date is null or undefined
  const isoString = date.toISOString(); // Convert to ISO string
  return isoString.substring(0, 10); // Extract date part (YYYY-MM-DD)
};
const CustomCalendar = ({ state, setState, setFormattedDates, setFormattedStartDate, setFormattedEndDate  }) => {



  useEffect(() => {
    if (state.length === 1) {
      const startDate = formatDate(state[0].startDate);
      const endDate = formatDate(state[0].endDate);
      setFormattedStartDate(startDate);
      setFormattedEndDate(endDate);
      setFormattedDates({ startDate, endDate });
    }
  }, [state, setFormattedDates]);
  return (
    <div key={JSON.stringify(state)}>
      <DateRangePicker
        onChange={(item) => {
          setState([item.selection]);
          
        }}
        moveRangeOnFirstSelection={false}
        months={2}
        ranges={state}
        direction="horizontal"
      />
    </div>
  )
}

export default CustomCalendar