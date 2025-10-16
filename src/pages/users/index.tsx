import React, { useState } from 'react'
import DefaultTemplate from 'src/components/templates'
import MainLayout from 'src/components/layouts/mainLayout'
import SubHeader from 'src/components/elements/SubHeader'
import AddIcon from '@mui/icons-material/Add'
import SecondaryLayout from 'src/components/layouts/secondaryLayout'
import Users from './users'
import CustomPopup from 'src/components/elements/CustomPopup'
import {
  Box,
  Checkbox,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import Visibility from '@mui/icons-material/Visibility'
import CustomDivider from 'src/components/elements/Divider'
import { subHeaderBody } from 'src/types'
import WithAuthRole from '../auth/WithAuthRole'
import { addUser } from 'src/redux/apis'

const index = () => {
  const [mainCheckbox, setMainCheckbox] = useState(false)
  const [childCheckboxes, setChildCheckboxes] = useState({
    produitsPapier: false,
    produitsNumeriques: false,
    rollBack: false,
  })

  const handleMainCheckboxChange = () => {
    setMainCheckbox(!mainCheckbox)
    setChildCheckboxes({
      produitsPapier: !mainCheckbox,
      produitsNumeriques: !mainCheckbox,
      rollBack: !mainCheckbox,
    })
  }

  const handleChildCheckboxChange = (childCheckbox) => {
    setChildCheckboxes({
      ...childCheckboxes,
      [childCheckbox]: !childCheckboxes[childCheckbox],
    })

    // Check if all child checkboxes are checked and update the main checkbox accordingly
    const allChecked = Object.values(childCheckboxes).every((value) => value)
    setMainCheckbox(allChecked)
  }

  const [mainCheckbox2, setMainCheckbox2] = useState(false)
  const [childCheckboxes2, setChildCheckboxes2] = useState({
    modifierSupprimer: false,
    modifierQuantite: false,
  })

  const handleMainCheckboxChange2 = () => {
    setMainCheckbox2(!mainCheckbox2)
    setChildCheckboxes2({
      modifierSupprimer: !mainCheckbox2,
      modifierQuantite: !mainCheckbox2,
    })
  }

  const handleChildCheckboxChange2 = (childCheckbox2) => {
    setChildCheckboxes2({
      ...childCheckboxes2,
      [childCheckbox2]: !childCheckboxes2[childCheckbox2],
    })

    // Check if all child checkboxes are checked and update the main checkbox accordingly
    const allChecked2 = Object.values(childCheckboxes2).every((value) => value)
    setMainCheckbox2(allChecked2)
  }
  const [showPassword, setShowPassword] = useState(false)

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }
  const [openModal, setOpenModal] = useState<boolean>(false)
  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const [formUser, setFormUser] = useState({})
  const handleChange = (event) => {
    setFormUser((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }))
  }

  const body: subHeaderBody = {
    title: 'Gestion des utilisateurs',
    elements: [
      {
        type: 'button',
        title: 'Ajouter un Nouvel',
        icon: <AddIcon />,
        style: {
          color: 'white',
          backgroundColor: '#3DB36C',
        },
        variant: 'outlined',
        onClick: () => handleModal(),
      },
    ],
  }

  return (
    <DefaultTemplate>
      <MainLayout>
        <SubHeader body={body} />
      </MainLayout>
      <SecondaryLayout>
        <Users />
      </SecondaryLayout>
      <CustomPopup
        open={openModal}
        title="Ajouter un nouvel utilisateur"
        type={'ajout'}
        handleClose={handleModal}
        onSubmit={() =>
          addUser(formUser, { ...childCheckboxes, ...childCheckboxes2 })
        }
      >
        <Box>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Nom"
                name="username"
                onChange={handleChange}
                required
                variant="outlined"
                margin="normal"
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                onChange={handleChange}
                required
                variant="outlined"
                margin="normal"
                type="email"
              />
              <TextField
                fullWidth
                label="Telephone"
                name="phone"
                onChange={handleChange}
                required
                variant="outlined"
                margin="normal"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Prenom"
                name="firstName"
                onChange={handleChange}
                required
                variant="outlined"
                margin="normal"
              />
              <TextField
                fullWidth
                label="Password"
                name="password"
                required
                variant="outlined"
                margin="normal"
                type={showPassword ? 'text' : 'password'}
                onChange={handleChange}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleTogglePasswordVisibility}
                        edge="end"
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>
        </Box>
        <Box
          sx={{
            padding: '40px 0px',
          }}
        >
          <CustomDivider label="autorisation" />
        </Box>
        <Box
          sx={{
            borderRadius: '7px',
            padding: '0',
            backgroundColor: 'rgba(244, 244, 244,0.5)',
          }}
        >
          <Box
            sx={{
              width: '91%',
              backgroundColor: '#E4F6FC',
              padding: '15px 30px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '7px 7px 0px 0px',
            }}
          >
            <Checkbox
              checked={mainCheckbox}
              onChange={handleMainCheckboxChange}
              color="primary"
              sx={{
                '& .MuiSvgIcon-root': {
                  fill: '#12B28C', // Change checkbox color
                },
              }}
            />
            <Typography
              style={{ marginLeft: '10px', fontWeight: 600, color: '#2D3D5A' }}
            >
              GÉRER LES COMMANDES
            </Typography>
          </Box>

          <Box sx={{ padding: '15px 30px' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 0px',
              }}
            >
              <Checkbox
                checked={childCheckboxes.produitsPapier}
                onChange={() => handleChildCheckboxChange('produitsPapier')}
                color="primary"
                sx={{
                  '& .MuiSvgIcon-root': {
                    fill: '#12B28C', // Change checkbox color
                  },
                }}
              />
              <Typography style={{ marginLeft: '10px', color: '#404651' }}>
                Produits en papier
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 0px',
              }}
            >
              <Checkbox
                checked={childCheckboxes.produitsNumeriques}
                onChange={() => handleChildCheckboxChange('produitsNumeriques')}
                color="primary"
                sx={{
                  '& .MuiSvgIcon-root': {
                    fill: '#12B28C', // Change checkbox color
                  },
                }}
              />
              <Typography style={{ marginLeft: '10px', color: '#404651' }}>
                Produits Numériques
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 0px',
              }}
            >
              <Checkbox
                checked={childCheckboxes.rollBack}
                onChange={() => handleChildCheckboxChange('rollBack')}
                color="primary"
                sx={{
                  '& .MuiSvgIcon-root': {
                    fill: '#12B28C', // Change checkbox color
                  },
                }}
              />
              <Typography style={{ marginLeft: '10px', color: '#404651' }}>
                Roll back
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            borderRadius: '7px',
            padding: '0',
            backgroundColor: 'rgba(244, 244, 244,0.5)',
            margin: '20px 0px',
          }}
        >
          <Box
            sx={{
              width: '91%',
              backgroundColor: '#E4F6FC',
              padding: '15px 30px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '7px 7px 0px 0px',
            }}
          >
            <Checkbox
              checked={mainCheckbox2}
              onChange={handleMainCheckboxChange2}
              color="primary"
              sx={{
                '& .MuiSvgIcon-root': {
                  fill: '#12B28C', // Change checkbox color
                },
              }}
            />
            <Typography
              style={{ marginLeft: '10px', fontWeight: 600, color: '#2D3D5A' }}
            >
              Situation stock
            </Typography>
          </Box>

          <Box sx={{ padding: '15px 30px' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 0px',
              }}
            >
              <Checkbox
                checked={childCheckboxes2.modifierSupprimer}
                onChange={() => handleChildCheckboxChange2('modifierSupprimer')}
                color="primary"
                sx={{
                  '& .MuiSvgIcon-root': {
                    fill: '#12B28C', // Change checkbox color
                  },
                }}
              />
              <Typography style={{ marginLeft: '10px', color: '#404651' }}>
                MODIFIER / SUPPRIMER
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 0px',
              }}
            >
              <Checkbox
                checked={childCheckboxes2.modifierQuantite}
                onChange={() => handleChildCheckboxChange2('modifierQuantite')}
                color="primary"
                sx={{
                  '& .MuiSvgIcon-root': {
                    fill: '#12B28C', // Change checkbox color
                  },
                }}
              />
              <Typography style={{ marginLeft: '10px', color: '#404651' }}>
                MODIFIER QUANTITÉ
              </Typography>
            </Box>
          </Box>
        </Box>
      </CustomPopup>
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN', 'ADMIN'])(index)
