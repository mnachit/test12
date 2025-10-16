import * as React from 'react'
import Drawer from '@mui/material/Drawer'
import { Box } from '@mui/material'
import ArrowLeft from '../../../assets/icons/ArrowLeft'
import styles from './drawer.module.scss'

interface TemporaryDrawerProps {
  open: boolean
  onClose: () => void
  title: string
  elements?: () => React.ReactNode
  children?: React.ReactNode
}

export default function TemporaryDrawer({
  open,
  onClose,
  title,
  elements,
  children,
}: TemporaryDrawerProps) {
  return (
    <Drawer anchor={'right'} open={open} >
      <Box className={styles.drawerHeader}>
        <div className={styles.drawerHeaderContainer}>
          <div className={styles.leftContent} onClick={onClose}>
            <ArrowLeft />
            <span className={styles.title}>{title}</span>
          </div>
          <div className={styles.elements}>{elements && elements()}</div>
        </div>
      </Box>
      <div id='TemporaryDrawer'>{children}</div>
    </Drawer>
  )
}
