import { Box } from '@mui/material'
import React from 'react'
import styles from './container.module.scss'
import Logo from 'src/components/elements/Logo'
const AuthContainer = ({ children }) => {
  return (
    <Box className={styles.container}>
      <Box sx={{ marginTop: '20px', marginBottom: '30px' }}>
        <Logo />
      </Box>
      {children}
    </Box>
  )
}

export default AuthContainer
