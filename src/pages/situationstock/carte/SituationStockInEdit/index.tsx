import { Box } from '@mui/material'
import React from 'react'

import styles from './index.module.scss'
import { StockArticles } from 'src/redux/slices/stockSlice'
import Form from './Form'

interface SituationStockInformationProps {
  data?: StockArticles
}

const SituationStockEdit: React.FC<SituationStockInformationProps> = ({
  data,
}) => {
  return (
    <Box className={styles.page}>
      <Form data={data} />
    </Box>
  )
}

export default SituationStockEdit
