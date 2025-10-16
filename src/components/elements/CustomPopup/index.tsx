import * as React from 'react'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import { Paper } from '@mui/material'

import styles from './custompopup.module.scss'
import CustomButton from '../CustomButton'
import Modification from 'src/assets/icons/Modfication'
import Close from 'src/assets/icons/Close'
import { Delete, Warning } from '@mui/icons-material'

const popupColors = (type: 'supression' | 'ajout' | 'modification' |'warning') => {
  let bgColor = ''
  let color = ''
  let icon = <></>
  switch (type) {
    case 'supression':
      bgColor = '#F0E3E3'
      color = '#641717'
      icon =  <Delete />
      break
    case 'ajout':
      bgColor = '#D7F5E3'
      color = '#052F16'
      icon =  <Modification />
      break
    case 'modification':
      bgColor = '#D6E5EF'
      color = '#2E4469'
      icon =  <Modification />
      break
    case 'warning':
      bgColor = '#fefada'
      color = '#2E4469'
      icon =  <Warning />
      break
    default:
      break
  }
  return {
    color,
    bgColor,
    icon
  }
}


interface CustomPopupProps {
  open: boolean
  handleClose: (id: number) => void
  type: 'supression' | 'ajout' | 'modification' | 'warning'
  title: string
  children: React.ReactNode
  onSubmit?: () => void
  selectedId?: number
}

export default function CustomPopup({
  open,
  handleClose,
  type,
  title,
  children,
  onSubmit,
  selectedId
}: CustomPopupProps) {
  const { color, bgColor, icon} = popupColors(type)

  return (
    <Paper>
      <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className={styles.popup}>
          <Box style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: color, backgroundColor: bgColor, }} >
            <Box className={styles.title}>
              {icon}
              {title}
            </Box>
            <Box style={{ gap: '10px', cursor: 'pointer' }} onClick={()=>{handleClose(selectedId)}} >
              {' '}
              <Close />{' '}
            </Box>
          </Box>
          <Box
            style={{
              backgroundColor: '#FFFFFF',
            }}
          >
            <Box style={{ padding: '20px 20px 10px 20px' }}>
              {children}
            </Box>
            <Box sx={{ padding: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: '40px', borderTop: '1px solid #EDF2F7', }} >
              <CustomButton
                color="#1A202C"
                bgColor="#EDF2F7"
                text={type === 'warning' ?'Close':'Annuler'}
                width="120px"
                onClick={() => handleClose(selectedId)}
              />
              <CustomButton
                hidden = {type === 'warning'}
                color={'white'}
                onClick={onSubmit}
                bgColor={
                  type === 'supression'
                    ? '#E78282'
                    : type === 'ajout'
                      ? '#3DB36C'
                      : '#3881A1'
                }
                text={
                  type === 'supression'
                    ? 'Supprimer'
                    : type === 'ajout'
                      ? 'Valider'
                      : 'Valider'
                }
                width="120px"
              />
            </Box>
          </Box>
        </Box>
      </Modal>
    </Paper>
  )
}
