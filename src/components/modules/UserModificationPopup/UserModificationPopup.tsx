import {
  Alert,
  Box,
  Checkbox,
  Grid,
  IconButton,
  InputAdornment,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import CustomDivider from 'src/components/elements/Divider'
import CustomPopup from 'src/components/elements/CustomPopup'
import axios from 'axios'

const UserModificationPopup = ({
  open,
  handleClose,
  selectedUser,
  setSelectedUser,
}) => {
  /*   ///////////////////////  */

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedUser((prev) => ({
      ...prev,
      [event.target.name]: event.target.value as string,
    }))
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

  const handleChildCheckboxChange = (childCheckbox) => {
    setChildCheckboxes((prevState) => ({
      ...prevState,
      [childCheckbox]: !prevState[childCheckbox],
    }))

    // Check if all child checkboxes are checked and update the main checkbox accordingly
    const allChecked = Object.values(childCheckboxes).every((value) => value)
    setMainCheckbox(allChecked)
  }

  const handleChildCheckboxChange2 = (childCheckbox2) => {
    setChildCheckboxes2((prevState) => ({
      ...prevState,
      [childCheckbox2]: !prevState[childCheckbox2],
    }))

    // Check if all child checkboxes are checked and update the main checkbox accordingly
    const allChecked2 = Object.values(childCheckboxes2).every((value) => value)
    setMainCheckbox2(allChecked2)
  }

  /*   ///////////////////////  */
  const [mainCheckbox, setMainCheckbox] = useState(false)

  const [childCheckboxes, setChildCheckboxes] = useState({
    produitsPapier: false,
    produitsNumeriques: false,
    rollBack: false,
  })

  useEffect(() => {
    if (
      selectedUser &&
      selectedUser.autorisation &&
      selectedUser.autorisation.props.children
    ) {
      console.log('childCheckboxes', childCheckboxes, childCheckboxes2)
      selectedUser.autorisation.props.children.forEach((child) => {
        const childText = child.props.children
        switch (childText) {
          case 'produits en papier':
            setChildCheckboxes((prev) => ({ ...prev, produitsPapier: true }))
            break
          case 'produits numeriques':
            setChildCheckboxes((prev) => ({
              ...prev,
              produitsNumeriques: true,
            }))
            break
          case 'roll back':
            setChildCheckboxes((prev) => ({ ...prev, rollBack: true }))
            break
          case 'modifier / supprimer':
            setChildCheckboxes2((prev) => ({
              ...prev,
              modifierSupprimer: true,
            }))
            break
          case 'modifier quantité':
            setChildCheckboxes2((prev) => ({ ...prev, modifierQuantite: true }))
            break
          default:
            break
        }
      })
    }
  }, [selectedUser])

  const handleMainCheckboxChange = () => {
    setMainCheckbox(!mainCheckbox)
    setChildCheckboxes({
      produitsPapier: !mainCheckbox,
      produitsNumeriques: !mainCheckbox,
      rollBack: !mainCheckbox,
    })
  }

  const [showPassword, setShowPassword] = useState(false)
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const [openSnackBar, setOpenSnackBar] = useState(false)
  const [snackBarMessage, setSnackBarMessage] = useState('')
  const [typeSnackBar, setTypeSnackBar] = useState<'success' | 'info' | 'warning' | 'error' | undefined>(undefined)
  const onSubmit = async () => {
    console.log('onSumit clicked')
    try {
      const token = {
        object: {
          token: {
            accessToken:
              'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItMUVDYU9QREJzYVZBMVBCcjViSXA5dE5oU3RYZWJUMWszUUFBQzhrMl9rIn0.eyJleHAiOjE3MTA3NzE0NzgsImlhdCI6MTcxMDc3MTE3OCwianRpIjoiNjA2MDM4NjItMDJmYi00ZjEwLWJiMzQtNGQ3MmUyMzkyNGY5IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL2F1dGgvcmVhbG1zL3NtYXJ0Y29udiIsImF1ZCI6WyJyZWFsbS1tYW5hZ2VtZW50IiwiYWNjb3VudCJdLCJzdWIiOiIzNWJhNDIyNi1lOTQ5LTQ5MjQtYmU2OS1mYTg0OWRkYzAxZDYiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiJjbGllbnQtZGhvYyIsInNlc3Npb25fc3RhdGUiOiIxODE4YjYwOC03MGRmLTRkN2QtODM2Ny0yNGViMTdiZjhlNTMiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbImh0dHA6Ly9sb2NhbGhvc3Q6ODA5MCJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsiTW9kUXRlIiwiUkIiLCJkZWZhdWx0LXJvbGVzLXNtYXJ0Y29udiIsIkdlc3RDYXJ0ZXMiLCJvZmZsaW5lX2FjY2VzcyIsImFkbWluIiwidW1hX2F1dGhvcml6YXRpb24iLCJQcmROdW0iLCJ1c2VyIiwiUHJkUGFwaWVyIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsicmVhbG0tbWFuYWdlbWVudCI6eyJyb2xlcyI6WyJ2aWV3LWlkZW50aXR5LXByb3ZpZGVycyIsInZpZXctcmVhbG0iLCJtYW5hZ2UtaWRlbnRpdHktcHJvdmlkZXJzIiwiaW1wZXJzb25hdGlvbiIsInJlYWxtLWFkbWluIiwiY3JlYXRlLWNsaWVudCIsIm1hbmFnZS11c2VycyIsInF1ZXJ5LXJlYWxtcyIsInZpZXctYXV0aG9yaXphdGlvbiIsInF1ZXJ5LWNsaWVudHMiLCJxdWVyeS11c2VycyIsIm1hbmFnZS1ldmVudHMiLCJtYW5hZ2UtcmVhbG0iLCJ2aWV3LWV2ZW50cyIsInZpZXctdXNlcnMiLCJ2aWV3LWNsaWVudHMiLCJtYW5hZ2UtYXV0aG9yaXphdGlvbiIsIm1hbmFnZS1jbGllbnRzIiwicXVlcnktZ3JvdXBzIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6ImVtYWlsIHByb2ZpbGUiLCJzaWQiOiIxODE4YjYwOC03MGRmLTRkN2QtODM2Ny0yNGViMTdiZjhlNTMiLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsIm5hbWUiOiJvdXNzYW1hIGVsIGJha2tvdXJpIiwicHJlZmVycmVkX3VzZXJuYW1lIjoib3Vzc2FtYSIsImxvY2FsZSI6ImVuIiwiZ2l2ZW5fbmFtZSI6Im91c3NhbWEiLCJmYW1pbHlfbmFtZSI6ImVsIGJha2tvdXJpIiwiZW1haWwiOiJvdXNzYW1hZWxiYWtrb3VyaUBnbWFpbC5jb20ifQ.Ap7L9b9phI-K4Hj3zQkFYHMBXj6eXn8NXP6Xxfele7XCuCX7RdHHqODiPJ5izTdDe8ytcTmUr7vkq47jlRJRhaXrDSGIIPItnzCo7dnqDc-wQs50kpz1Y5XufpdFVDIKpR2Bg0S7iUWdH59rmnghAgOyyJR4-YpU78SS9Jtco6OEqel0J4V0DsBGJYXOimbjmX0ErV-jF0wrY-xze8QGEb4IWOVIC3B4P4blx9uTW0Znrw-PT8Xx_w4-NHk-w2hjw6UG4LHtMMpN59r0tZivmyccwSgHqyEVjBlxyN78lnE7xNNOWFZqR83N1yjV7TFeA4yJVLv4KP4IuK5W0ve9pg',
            refreshToken:
              'eyJhbGciOiJIUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI1ODQ5OGQ2MS02MTE2LTRiOWYtYjZiYi0zMDM3ZmZhMjI0M2UifQ.eyJleHAiOjE3MTA3NzI5NzgsImlhdCI6MTcxMDc3MTE3OCwianRpIjoiZGIyODEyODYtYmIyMC00ZjRjLWIzNDctMjgxMzIyNDQyZWQ2IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL2F1dGgvcmVhbG1zL3NtYXJ0Y29udiIsImF1ZCI6Imh0dHA6Ly9sb2NhbGhvc3Q6ODA4MC9hdXRoL3JlYWxtcy9zbWFydGNvbnYiLCJzdWIiOiIzNWJhNDIyNi1lOTQ5LTQ5MjQtYmU2OS1mYTg0OWRkYzAxZDYiLCJ0eXAiOiJSZWZyZXNoIiwiYXpwIjoiY2xpZW50LWRob2MiLCJzZXNzaW9uX3N0YXRlIjoiMTgxOGI2MDgtNzBkZi00ZDdkLTgzNjctMjRlYjE3YmY4ZTUzIiwic2NvcGUiOiJlbWFpbCBwcm9maWxlIiwic2lkIjoiMTgxOGI2MDgtNzBkZi00ZDdkLTgzNjctMjRlYjE3YmY4ZTUzIn0.rMptvXg5J5CIfJk5ty8kc1qic6ItMLakXuuLYiEgQf0',
            refreshExpiresIn: 1800,
            tokenType: 'Bearer',
            tokenExpiresIn: 300,
          },
          roles: null,
        },
        string:
          '{roles=[ModQte, RB, default-roles-smartconv, GestCartes, offline_access, admin, uma_authorization, PrdNum, user, PrdPapier]}',
      }
      const response = await axios.put('http://localhost:8083/api/rbac/user', {
        headers: {
          Authorization: 'Bearer ' + token.object.token.accessToken,
        },
      })

      if (response) {
        setSnackBarMessage('Les modifications ont été enregistrées avec succès')
        setTypeSnackBar('success')
        setOpenSnackBar(true)
      }
    } catch (error) {
      setSnackBarMessage(
        "Échec. Quelque chose s'est mal passé. Veuillez réessayer.",
      )
      setTypeSnackBar('error')
      setOpenSnackBar(true)
    }
  }
  return (
    <CustomPopup
      open={open}
      title="Modifier"
      type={'modification'}
      handleClose={() => {
        setChildCheckboxes({
          produitsPapier: false,
          produitsNumeriques: false,
          rollBack: false,
        })
        setChildCheckboxes2({
          modifierSupprimer: false,
          modifierQuantite: false,
        })
        handleClose()
      }}
      onSubmit={onSubmit}
    >
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={6}>
            <TextField
              fullWidth
              name="lastName"
              label="Nom"
              required
              variant="outlined"
              margin="normal"
              onChange={handleChange}
              value={selectedUser?.lastName}
            />
            <TextField
              fullWidth
              label="Email"
              required
              variant="outlined"
              margin="normal"
              type="email"
              onChange={handleChange}
              value={selectedUser?.email}
            />
            <TextField
              fullWidth
              label="Telephone"
              required
              variant="outlined"
              margin="normal"
              onChange={handleChange}
              value={selectedUser?.phone}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Prenom"
              required
              variant="outlined"
              margin="normal"
              onChange={handleChange}
              value={selectedUser?.firstName}
            />
            <TextField
              fullWidth
              onChange={handleChange}
              label="Password"
              required
              variant="outlined"
              margin="normal"
              type={showPassword ? 'text' : 'password'}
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
            sx={{ display: 'flex', alignItems: 'center', padding: '20px 0px' }}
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
            sx={{ display: 'flex', alignItems: 'center', padding: '20px 0px' }}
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
            sx={{ display: 'flex', alignItems: 'center', padding: '20px 0px' }}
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
            sx={{ display: 'flex', alignItems: 'center', padding: '20px 0px' }}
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
            sx={{ display: 'flex', alignItems: 'center', padding: '20px 0px' }}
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
      <Snackbar
        open={openSnackBar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackBar(false)}
      >
        <Alert
          onClose={() => setOpenSnackBar(false)}
          severity={typeSnackBar}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackBarMessage}
        </Alert>
      </Snackbar>
    </CustomPopup>
  )
}

export default UserModificationPopup
