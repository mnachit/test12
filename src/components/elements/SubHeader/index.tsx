import React, { useEffect } from 'react'

import styles from './subheader.module.scss'
import CustomButton from '../CustomButton'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import { Box, Button, ButtonGroup, ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper, Typography, } from '@mui/material'
import { useRouter } from 'next/router'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft'
import { StatusComponent } from 'src/utils'
import { subHeaderBody } from 'src/types'
import { useAppDispatch } from 'src/redux/store'
import { fetchOrderChart } from 'src/redux/slices/dashboardSlice'

interface SubHeaderProps { body: subHeaderBody }

const SubHeader: React.FC<SubHeaderProps> = ({ body }) => {
  const dispatch = useAppDispatch();
  const [open, setOpen] = React.useState(false)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const [selectedIndex, setSelectedIndex] = React.useState('allTime')

  useEffect(() => {
    if (selectedIndex) {
      dispatch(fetchOrderChart({ date: selectedIndex }))
    }
  }, [selectedIndex]);

  const handleClick = () => {
    console.info(`You clicked `, selectedIndex);
  }

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    value: string,
  ) => {
    setSelectedIndex(value)
    setOpen(false)
  }

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen)
  }
  const getComponent = (
    element: {
      type?: 'button' | 'status' | 'selector'
      title?: string
      options?: Array<{ label: string, value: string }>
      icon?: JSX.Element
      style?: React.CSSProperties
      variant?: 'text' | 'outlined' | 'contained'
      onClick?: () => void
      disabled?: boolean
    },
    index,
  ) => {
    if (element.type === 'button') {
      return (
        <CustomButton
          hidden = {true} //{element?.title=='Exporter'?true:false}
          variant={element?.variant}
          color={element?.style?.color}
          bgColor={element?.style?.backgroundColor}
          Padding={String(element?.style?.padding)}
          key={'headerAction' + index}
          height={String(element?.style?.height)}
          icon={element?.icon}
          onClick={() => element.onClick()}
          text={element?.title}
          disabled={element?.disabled}
        />
      )
    } else if (element.type === 'status') {
      return StatusComponent(element.title)
    } else if (element.type === 'selector') {
      return (
        <React.Fragment key={'headerAction' + index}>
          <ButtonGroup
            variant="contained"
            ref={anchorRef}
            aria-label="Button group with a nested menu"
          >
            <Button sx={{ backgroundColor: '#EDFBFF', color: '#1A202C', fontWeight: 600, padding: '10px 30px', }} onClick={handleClick} >
              {element.options.find((elm) => elm.value === selectedIndex).label}
            </Button>
            <Button size="small" aria-controls={open ? 'split-button-menu' : undefined} aria-expanded={open ? 'true' : undefined} aria-label="select merge strategy" aria-haspopup="menu" onClick={handleToggle} sx={{ backgroundColor: '#2B466F', }} >
              <CalendarTodayIcon />
              <ArrowDropDownIcon />
            </Button>
          </ButtonGroup>
          <Popper
            sx={{ zIndex: 1, }}
            open={open}
            anchorEl={anchorRef.current}
            role={undefined}
            transition
            disablePortal
          >
            {({ TransitionProps, placement }) => (
              <Grow
                {...TransitionProps}
                style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom', backgroundColor: '#D9D9D9', }}
              >
                <Paper>
                  <ClickAwayListener onClickAway={handleToggle}>
                    <MenuList id="split-button-menu" autoFocusItem>
                      {element.options.map((option) => (
                        <MenuItem
                          sx={{ borderBottom: '3px solid #d9d9d9', backgroundColor: 'rgba(255,255,255,0.5)', }}
                          key={option.value}
                          selected={option.value === selectedIndex}
                          onClick={(event) => handleMenuItemClick(event, option.value)}
                        >
                          {option.label}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </ClickAwayListener>
                </Paper>
              </Grow>
            )}
          </Popper>
        </React.Fragment>
      )
    }
  }

  const router = useRouter()
  return (
    <div className={styles.subHeaderContainer}>
      {body?.back && (
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '-20px', }} >
          <CustomButton
            color='#485a75'
            icon={<KeyboardArrowLeftIcon />}
            text={body?.back?.title}
            onClick={() => router.back()}
            variant="text"
          />
          {body?.information && (
            <Box style={{ fontFamily: `'Inter', sans-serif`, fontWeight: '600', fontSize: '14px', lineHeight: '30px', letterSpacing: '2%', color: '#ffffffb3', marginRight: '20px', }} >
              {body?.information}
            </Box>
          )}
        </Box>
      )}
      <Box sx={{ width: '100%', display: { md: 'flex', sm: 'block' }, justifyContent: { md: 'space-between', sm: 'center' }, }} >
        <span className={styles.subHeaderTitle}>{body?.title}</span>
        <div className={styles.buttonsContainer}>
          {body?.elements &&
            body.elements.map((element, index) => getComponent(element, index))}
        </div>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%',
          rowGap: '20px',
          marginTop: '10px',
        }}
      >
        {body?.cards &&
          body.cards.map((card, index) => (
            <Box
              key={'Card' + index}
              sx={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'nowrap',
                width: card?.style?.boxWidth,
                backgroundColor: card.style.backgroundColor,
                padding: '15px',
                columnGap: '10px',
                borderRadius: '10px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: card?.style?.boxBgColor,
                  padding: '20px 15px',
                  borderRadius: '5px',
                  width: '15%',
                }}
              >
                {card.icon}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  width: '70%',
                }}
              >
                <Typography
                  sx={{
                    color: card.style.color,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    fontSize: '15px',
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    color: card.style.color,
                    fontWeight: 700,
                    fontSize: '35px',
                  }}
                >
                  {card?.number}
                </Typography>
              </Box>
            </Box>
          ))}
      </Box>
    </div>
  )
}

export default SubHeader
