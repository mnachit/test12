import { Box, Card, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CustomButton from 'src/components/elements/CustomButton'
import CustomizedTable from 'src/components/elements/Table'
import TableLayout from 'src/components/layouts/tableLayout'
import Pen from 'src/assets/icons/Pen'
import Delete from 'src/assets/icons/Delete'
import { RootState, useAppDispatch, useAppSelector } from 'src/redux/store'
import { User, fetchUser } from 'src/redux/slices/userSlice'
import UserModificationPopup from 'src/components/modules/UserModificationPopup/UserModificationPopup'
import { StatusComponent } from 'src/utils'
import CustomPopup from 'src/components/elements/CustomPopup'
// import PaginationTable from 'src/components/elements/Table pagination'
import axios from 'axios'
import { Column } from 'src/types'

const users = () => {
  const rowsPerPageOptions = [5, 10, 25]
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0])
  const dispatch = useAppDispatch()
  const userDataState = useAppSelector((state: RootState) => {
    if (state?.users?.data?.content?.length) {
      const userData = []
      state?.users?.data.content?.forEach((user) => {
        const autorisation = (
          <Box
            sx={{
              display: 'flex',
              gap: '10px',
            }}
          >
            {user?.autorisation.map((item) => {
              return StatusComponent(item)
            })}
          </Box>
        )
        const newObj = { ...user, autorisation }

        userData.push(newObj)
      })

      return { ...state.users.data, content: userData }
    }
    console.log('state.users', state.users)
    return state?.users?.data
  })
  useEffect(() => {
    setPage(0)
    setRowsPerPage(rowsPerPageOptions[0])
  }, [])

  useEffect(() => {
    dispatch(fetchUser())
  }, [dispatch])

  const [selectedUser, setSelectedUser] = useState<User>(null)

  const [openModal, setOpenModal] = useState<boolean>(false)
  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const handleClose = () => {
    setOpenModal(false)
    setSelectedUser(null)
  }
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const handleModalDelete = () => {
    setOpenModalDelete(!openModalDelete)
  }
  const createModifyButton = (user) => (
    <CustomButton
      bgColor="#FFC671"
      color="white"
      width="34px"
      height="34px"
      onClick={() => {
        setSelectedUser(user)
        handleModal()
      }}
      icon={<Pen />}
    />
  )
  const createDeleteButton = () => (
    <CustomButton
      bgColor="#E78282"
      color="white"
      width="34px"
      height="34px"
      onClick={handleModalDelete}
      icon={<Delete />}
    />
  )
  
  const columns: Column[] = [
    {
      name: 'id',
      displayName: 'ID USER',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
    {
      name: 'fullName',
      displayName: 'Nom & PRÉNOM',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
    {
      name: 'email',
      displayName: 'EMAIL',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
    {
      name: 'phone',
      displayName: 'Téléphone',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
    {
      name: 'autorisation',
      displayName: 'autorisation',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
    {
      name: 'action',
      displayName: 'action',
      align: 'left',
      actionRenderer: (user) => (
        <>
          {createModifyButton(user)}
          {createDeleteButton()}
        </>
      ),
    },
  ]

  const onDelete = async (selectedUser) => {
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
      const response = await axios.put(
        'http://localhost:8083/api/rbac/user?id=' + selectedUser.id,
        {
          headers: {
            Authorization: 'Bearer ' + token.object.token.accessToken,
          },
        },
      )

      if (response) {
        // setSnackBarMessage('Les modifications ont été enregistrées avec succès')
        // setTypeSnackBar('success')
        // setOpenSnackBar(true)
      }
    } catch (error) {
      // setSnackBarMessage(
      //   "Échec. Quelque chose s'est mal passé. Veuillez réessayer.",
      // )
      // setTypeSnackBar('error')
      // setOpenSnackBar(true)
      alert('error')
    }
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          width: '100%',
          padding: '20px 0px',
        }}
      >
        <Box
          sx={{
            width: '85%',
            margin: '26px 0px 0px 10px',
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'row',
            flexWrap: 'wrap',
            rowGap: '30px',
            columnGap: '20px',
          }}
        >
          <Card
            sx={{
              width: '100%',
              padding: '15px',
            }}
          >
            <TableLayout>
              <CustomizedTable
                data={userDataState.content as []}
                columns={columns}
                hasPagination={true}
                page={page}
                rowsPerPage={rowsPerPage}
              />
            </TableLayout>
          </Card>
          <Card
            sx={{
              width: '100%',
            }}
          >
            <Box>
              {/* <PaginationTable
                data={userDataState}
                 
                 page={page}
                 setPage={setPage}
                 rowsPerPage={rowsPerPage}
                 setRowsPerPage={setRowsPerPage}  
              /> */}
            </Box>
          </Card>
        </Box>
      </Box>
      <UserModificationPopup
        open={openModal}
        handleClose={handleClose}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />
      <CustomPopup
        open={openModalDelete}
        title="Supprimer"
        type={'supression'}
        handleClose={handleModalDelete}
        onSubmit={()=>{onDelete}}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              padding: '20px 0px',
            }}
          >
            <Typography align="center">
              Êtes-vous sûr de vouloir supprimer cet utilisateur
            </Typography>
            <Typography align="center">
              Cette action est irréversible
            </Typography>
          </Box>
        </Box>
      </CustomPopup>
    </>
  )
}

export default users
