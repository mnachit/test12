import React, { useState } from 'react';
import { Box, Typography, Select, MenuItem, FormControl, } from '@mui/material';
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Line } from 'recharts'


const DashboardLineChart = ({ dataLineChart }) => {

  const currentYear = new Date().getFullYear();

  const generateYears = () => {
    const years = [];
    for (let i = 0; i < 6; i++) {
      years.push(currentYear - i);
    }
    return years;
  };

  const availableYears = generateYears();

  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [selectedMonth, setSelectedMonth] = useState('All');

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
  };

  interface CustomTooltipProps {
    active?: boolean;
    payload?: { value: number }[];
    name?: string | number;
  }

  const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: '#E2ECFF',
          padding: '10px 20px'
        }}>
          <p style={{
            fontWeight: 700,
            color: '#012153'
          }}>{` ${payload[0].value} Ventes`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Box sx={{ width: '100%', marginBottom: '20px', textAlign: 'left', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottom: '3px solid #ECECEC', padding: '0px 60px 30px 60px' }}>
        <Typography variant="h5" sx={{
          width: '50%',
          color: '#012153',
          fontWeight: 700,
          textTransform: 'uppercase'
        }}>Statistiques des Ventes</Typography>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'end', columnGap: '20px' }}>
          <Box>
            <FormControl>
              <Select
                value={selectedYear}
                onChange={handleYearChange}
                inputProps={{ id: 'year-select' }}
              >
                {availableYears.map((year) => (
                  <MenuItem key={year} value={year.toString()}>
                    {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box>
            <FormControl>
              <Select
                style={{
                  backgroundColor: '#EDFBFF',
                  border: 'none'
                }}
                value={selectedMonth}
                onChange={handleMonthChange}
                inputProps={{ id: 'month-select' }}
              >
                <MenuItem value="All">Tous</MenuItem>
                <MenuItem value="janvier">Janvier</MenuItem>
                <MenuItem value="fev">Février</MenuItem>
                <MenuItem value="mar">Mars</MenuItem>
                <MenuItem value="avr">Avril</MenuItem>
                <MenuItem value="mai">Mai</MenuItem>
                <MenuItem value="juin">Juin</MenuItem>
                <MenuItem value="juillet">Juillet</MenuItem>
                <MenuItem value="aout">Aout</MenuItem>
                <MenuItem value="septmebre">Septembre</MenuItem>
                <MenuItem value="octobre">Octobre</MenuItem>
                <MenuItem value="novembre">Novembre</MenuItem>
                <MenuItem value="decombre">Décembre</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </Box>
      <Box sx={{
        padding: '10px 0px'
      }}>
        <LineChart width={1100} height={300} data={dataLineChart} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <CartesianGrid strokeDasharray="3 3" />
          <Line type="monotone" dataKey="value" stroke="#165BAA" />
        </LineChart>
      </Box>
    </>
  )
}

export default DashboardLineChart