import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const InfoPaiement = ({ data }) => {
  const paymentDate = new Date(data?.paymentDate);

  // Get the month, year, and day
  const month = paymentDate.toLocaleString('default', { month: 'long' });
  const year = paymentDate.getFullYear();
  const day = paymentDate.getDate();

  // Concatenate to form the desired format
  const formattedDate = `${month} ${day}, ${year}`;
  return (
    <Box sx={{ width: '100%', }} >
      <Card sx={{ width: '100%', borderRadius: '10px', }} >
        <CardContent sx={{ padding: '0', }} >
          <Typography fontSize={14} color={'#34538A'} fontWeight={900} sx={{ textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', padding: '10px 10px', }} >
            Information de paiement
          </Typography>
          <Box sx={{ padding: '20px', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', rowGap: '20px', }} >
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                ID de paiement
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.paymentId}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Date de paiement
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {formattedDate}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Total Montant payé
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.paymentAmount}  {data?.paymentCurrency}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default InfoPaiement