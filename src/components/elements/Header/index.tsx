import React, { useEffect, useState } from 'react'
import Router, {useRouter} from 'next/router'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined'
import { useMediaQuery, ListItemText, ListItem, List, Drawer, IconButton, Typography, Toolbar, AppBar, Menu, MenuItem, Box, } from '@mui/material'
import styles from './Header.module.scss'
import Profile from '../../../assets/icons/Profile'
import Link from 'next/link'
import CustomButton from '../CustomButton'
import Export from 'src/assets/icons/Export'
import Logo from '../Logo'
import { useAppDispatch, useAppSelector } from 'src/redux/store'
import { fetchConnectedUser } from 'src/redux/slices/connectedUser'

const Header: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const isSmallScreen = useMediaQuery('(max-width:820px)')
  const dispatch = useAppDispatch()
  const router = useRouter()
  const connectedUser = useAppSelector((state) => state.connectedUser)
  const [anchorEl, setAnchorEl] = useState(null)
  const handleClick = (event) => {
    anchorEl !== null ? setAnchorEl(null) : setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    // if (menuRef.current && !menuRef.current.contains(event.target)) {
    setAnchorEl(null)
    // }
  }

  const toggleDrawer = (open: boolean) => () => {
    setIsDrawerOpen(open)
  }

  const centralMenuItems: { label: string; route: string }[] = [
    { label: 'Tableau de bord', route: '/tableaubord' },
    { label: 'Commandes', route: '/orders' },
    { label: 'Situation stock', route: '/situationstock' },
    // { label: 'Gestion utilisateurs', route: '/users' },
  ]

  useEffect(() => {
    if (!connectedUser) dispatch(fetchConnectedUser())
  }, [])

  useEffect(() => {
    if (connectedUser) console.log('connected User ===>', connectedUser)
  }, [])

  return (
    <div className={styles.headerContainer}>
      <AppBar position="static" className={styles.customAppBar}>
        <Toolbar className={styles.customAppBarContent}>
          <div className={styles.leftMenu}>
            <Logo width={80} height={78} />

            <Typography
              variant="h6"
              style={{
                fontFamily: '"Poppins" , sans-serif',
                fontWeight: 700,
                fontSize: '25px',
                lineHeight: '50.88px',
                letterSpacing: '10%',
              }}
            >
              DHOC
            </Typography>
          </div>

          {isSmallScreen ? (
            <>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>

              <Drawer
                anchor="left"
                open={isDrawerOpen}
                onClose={toggleDrawer(false)}
              >
                <List>
                  {centralMenuItems.map((item, index) => (
                    <ListItem button key={index}>
                      <ListItemText primary={item?.label} />
                    </ListItem>
                  ))}
                </List>
              </Drawer>
            </>
          ) : (
            <div className={styles.centralMenu}>
              {centralMenuItems.map((item, index) => (
                <div className={styles.linkContainer}
                  style={(item?.route === router.pathname) ? { borderBottom: '2px solid #aae6ff' } : { borderBottom: '2px solid transparent' }}
                  key={'menuItems' + index}>
                  <Link
                    className={styles.link}
                    style={(item?.route === router.pathname) ? { color: '#aae6ff', } : { color: 'white' }}
                    href={item?.route}>
                    {item?.label}
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className={styles.rightMenu}>
            <IconButton
              edge="end"
              color="inherit"
              style={{ width: '28px', height: '35px' }}
              aria-label="Notifications"
            >
              <NotificationsOutlinedIcon />
            </IconButton>
            <IconButton
              edge="end"
              color="inherit"
              aria-label="Profile"
              onClick={handleClick}
            >
              <Profile />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <MenuItem
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <Box>Ahmed Mansouri</Box>
                <Box>ADMIN</Box>
              </MenuItem>
              <MenuItem>
                <CustomButton
                  bgColor="#FFB9B9"
                  color="#7B0000"
                  text={'Se déconnecter'}
                  icon={<Export />}
                  iconPosition="left"
                  onClick={() => {
                    localStorage.removeItem("authentication")
                    Router.push('/auth/login')
                  }}
                />
              </MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default Header
