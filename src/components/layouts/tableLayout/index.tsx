import React, { ReactNode } from 'react'

import styles from './tableLayout.module.scss'

const TableLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableSubContainer}>{children}</div>
    </div>
  )
}

export default TableLayout
