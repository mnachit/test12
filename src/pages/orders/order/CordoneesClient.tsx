import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const CordoneesClient = ({ data }) => {
  return (
    <Box sx={{ width: '100%', }} >
      <Card sx={{  borderRadius: '10px', }} >
        <CardContent sx={{ padding: '0', }} >
          <Typography fontSize={14} color={'#34538A'} fontWeight={900} sx={{ textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', padding: '10px 10px', }} >
            Coordonnées client
          </Typography>
          <Box sx={{ padding: '20px', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', rowGap: '10px', }} >
            {/* { data?.customer.coordoneesClient?.type === 'physique' ? (
                    <> */}
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Nom
              </Typography>
              <Typography  fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.customer.lastName}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Prénom
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.customer.firstName}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                {data?.customer.identityType}  
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.customer.identityNumber}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Adresse
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.deliveryAddress}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                GSM
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.customer.phoneNumber}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }} >
              <Typography textTransform={'uppercase'} fontSize={'12px'} fontWeight={600} sx={{ color: '#4A5568', }} >
                Email
              </Typography>
              <Typography fontSize={'12px'} fontWeight={500} sx={{ color: '#2D3748', }} >
                {data?.customer.email}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default CordoneesClient