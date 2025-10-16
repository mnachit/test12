import React, { useEffect, useState } from 'react';
import { Box, Card } from '@mui/material';
import { RootState, useAppDispatch, useAppSelector } from 'src/redux/store';
import { fetchDateRange, fetchLineChart } from 'src/redux/slices/dashboardSlice';
import DashboardLineChart from './DashboardLineChart';
import DashboardPieChart from './DashboardPieChart';
import DashboardSellsTable from './DashboardSellsTable';


const Dashboard: React.FC = () => {

  // fetch on line chart

  const dispatch = useAppDispatch();
  const dataPieChart = useAppSelector((state: RootState) => state.orderCount.dataOrderChart.productTypePercentage)
  const { dataLineChart } = useAppSelector((state: RootState) => state.linechart)
  const dataBestSells = useAppSelector((state: RootState) => state.orderCount.dataOrderChart.mostSoldProducts)

  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const orderCount = useAppSelector((state: RootState) => state.daterange.dataDateRange);


  const [selectedYear, setSelectedYear] = useState<string>(`${orderCount?.currentYear}`);
  useEffect(() => {
    dispatch(fetchLineChart({ year: selectedYear, month: selectedMonth })),
      dispatch(fetchDateRange())
  }, [dispatch, selectedYear, selectedMonth])

  return (
    <>

      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '30px 0px', flexDirection: 'row', flexWrap: 'wrap', rowGap: '20px' }}>
        <Card sx={{ width: '82%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          <DashboardLineChart  dataLineChart={dataLineChart} selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} selectedYear={selectedYear} setSelectedYear={setSelectedYear} />
        </Card>
        <Box sx={{
          width: '82%',
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          columnGap: '2%',
          rowGap: '20px'
        }}>
          <Card sx={{
            width: { sm: '100%', md: '30%' },
          }}>
            <DashboardPieChart dataPieChart={dataPieChart} />
          </Card>
          <Card sx={{
            width: { sm: '100%', md: '68%' }
          }}>
            <DashboardSellsTable dataBestSells={dataBestSells} />
          </Card>
        </Box>
      </Box>
    </>
  )
}

export default Dashboard