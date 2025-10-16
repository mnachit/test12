import React, { ReactNode } from 'react'

import styles from './secondaryLayout.module.scss'

interface SecondaryTemplateProps {
  children: ReactNode
}

const SecondaryLayout: React.FC<SecondaryTemplateProps> = ({ children }) => {
  return <div className={styles.secondaryLayoutContainer} >{children}</div>
}

export default SecondaryLayout
