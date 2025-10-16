import React, { ReactNode } from 'react'

import styles from './templates.module.scss'

interface DefaultTemplateProps {
  children: ReactNode
}

const DefaultTemplate: React.FC<DefaultTemplateProps> = ({ children }) => {
  return (
    <div className={styles.container}>
      <main>{children}</main>
    </div>
  )
}

export default DefaultTemplate
