import * as React from 'react'
import { List, Box } from '@mui/material'
import styles from './article.module.scss'

const Article = ({ children }) => {
  return (
    <Box className={styles.articleContainer}>
      <List sx={style}>{children}</List>
    </Box>
  )
}

export default Article

const style = {
  py: 0,
  width: '100%',
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
}
