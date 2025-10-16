import { Box, List, ListItem, ListItemText, Typography } from '@mui/material'
import React from 'react'
import { Cell, Pie, PieChart, Tooltip } from 'recharts'

const DashboardPieChart = ({ dataPieChart }) => {
  // Colors for the pie chart segments
  const colors = ['#FFCD4C', '#65D8E8', '#6484B1'];
  dataPieChart = dataPieChart == null ? [] : dataPieChart;
  return (
    <Box>
      <Typography sx={{
        backgroundColor: '#BEE0FB',
        color: '#012153',
        width: '100%',
        fontWeight: 600,
        fontSize: '20px',
        textTransform: 'uppercase',
        height: '70px',
        padding: '30px 20px'
      }}>
        Par Types
      </Typography>
      <PieChart width={300} height={300}>
        <Pie
          dataKey="value" // Add dataKey here
          data={dataPieChart}
          cx={170}
          cy={130}
          innerRadius={70}
          outerRadius={120}
          fill="#8884d8"
        >
          {dataPieChart.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
      <List>
        {dataPieChart.map((entry, index) => (
          <ListItem key={`list-item-${index}`} sx={{
            borderTop: '2px solid #E2E8F0',
            padding: '9px 24px'
          }} >

            <Box sx={{ backgroundColor: colors[index % colors.length], width: 20, height: 20, borderRadius: '50%' }}></Box>
            <ListItemText sx={{
              ".css-10hburv-MuiTypography-root":{
                lineHeight: "1.2"
              },
              marginLeft:"25px"
            }}
              primary={`${entry.name}`}
            />

            <ListItemText sx={{ float: 'right', textAlign: 'right' }}
              primary={`${entry.value + "%"}`}
            />

          </ListItem>
        ))}
      </List>
    </Box>
  )
}

export default DashboardPieChart