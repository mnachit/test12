import { Box, Typography } from '@mui/material'
import React from 'react'
import CustomizedTable from 'src/components/elements/Table'
import TableLayout from 'src/components/layouts/tableLayout'

const DashboardSellsTable = ({ dataBestSells }) => {
  dataBestSells = dataBestSells == null ? [] : dataBestSells;
  const columns = [
    { name: 'number', displayName: 'N°', align: 'center', customRender: (value: string) => <Typography sx={{ color: '#007BDC', fontWeight: 700 }} >{value}</Typography> },
    { name: 'code', displayName: 'Code', align: 'left' },
    { name: 'title', displayName: 'Titre', align: 'left' },
  ]
  return (
    <Box>
      <Typography sx={{ backgroundColor: '#BEE0FB', color: '#012153', width: '100%', fontWeight: 600, fontSize: '20px', textTransform: 'uppercase', height: '47.5px', padding: '30px 20px 0px 20px' }}>
        Meilleures ventes
      </Typography>
      <Typography sx={{ backgroundColor: '#BEE0FB', color: '#1D1D1D', width: '100%', fontWeight: 500, fontSize: '15px', padding: '0px 20px 30px 20px' }}>
        Les 5 articles incontournables du mois
      </Typography>
      <Box>
        <TableLayout>
          <CustomizedTable
            data={dataBestSells.slice(0, 5)}
            columns={columns}
            headerCellProps={
              {
                sx: { backgroundColor: '#F2FAFF' }
              }
            }
            mainCellProps={
              {
                sx: { height: '70px' }
              }
            }
            firstRowHeaderCenter={true}
          />
        </TableLayout>
      </Box>
    </Box>
  )
}

export default DashboardSellsTable