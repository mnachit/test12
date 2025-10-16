import React from 'react'

import Divider from '@mui/material/Divider'

import styles from './divider.module.scss'

const CustomDivider = ({
  label,
  align = 'center',
}: {
  label?: string
  align?: 'center' | 'right' | 'left'
}) => {
  return label ? (
    <Divider textAlign={align}>
      <span className={styles.label}>{label}</span>
    </Divider>
  ) : (
    <Divider />
  )
}

export default CustomDivider
