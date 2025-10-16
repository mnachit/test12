import React from 'react'
import Button from '@mui/material/Button'
import { IconButton } from '@mui/material'

interface CustomButtonProps {
  icon?: React.ReactNode // Define icon type here, assuming it comes from your icon library
  text?: string
  iconPosition?: 'left' | 'right'
  width?: string
  height?: string
  color?: string
  bgColor?: string
  Padding?: string
  margin?: string
  onClick?: () => void
  variant?: 'text' | 'outlined' | 'contained'
  disabled?: boolean
  hidden?: boolean
}

const CustomButton: React.FC<CustomButtonProps> = ({
  width = 'auto',
  height,
  icon,
  text,
  color,
  bgColor,
  Padding,
  margin,
  iconPosition = 'left',
  onClick,
  variant = 'contained',
  disabled,
  hidden = false,
  ...rest
}) => {
  return (
    !hidden && <Button
      style={{
        backgroundColor: bgColor,
        color: color,
        width:width,
        height: height,
        minWidth: width,
        minHeight: '42px',//height,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textTransform: 'capitalize',
        fontFamily: `'Inter', sans-serif`,
        fontSize: '13px',
        fontWeight: 700,
        lineHeight: '14px',
        letterSpacing: '0em',
        borderColor: color,
        padding: Padding,
        margin: margin
      }}
      variant={variant}
      {...rest}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' && (
        <IconButton color="inherit" aria-label="icon" size="small"> 
          {icon}
        </IconButton>
      )}
      {text && text}
      {icon && iconPosition === 'right' && (
        <IconButton color="inherit" aria-label="icon" size="small">
          {icon}
        </IconButton>
      )}
    </Button>
  )
}

export default CustomButton
