import * as React from 'react'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import { Paper } from '@mui/material'

import styles from './popup.module.scss'

interface BasicModalProps {
  open: boolean
  handleClose: () => void
  children: React.ReactNode
}

export default function BasicModal({
  open,
  handleClose,
  children,
}: BasicModalProps) {
  return (
    <Paper>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className={styles.modal}>{children}</Box>
      </Modal>
    </Paper>
  )
}
