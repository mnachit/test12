import React, { ReactNode } from 'react'

import styles from './layouts.module.scss'
import Header from '../../elements/Header'

const MainLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className={styles.layoutContainer}>
      <Header />
      {children}
    </div>
  )
}

export default MainLayout
