import axios, { AxiosResponse } from 'axios'
import Router from 'next/router'

const authAPI = process.env.NEXT_PUBLIC_BASE_URL_AUTH;
const backendAPI = process.env.NEXT_PUBLIC_BASE_URL_BACKEND;

// const token = {
//   object: {
//     token: {
//       accessToken:
//         'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItMUVDYU9QREJzYVZBMVBCcjViSXA5dE5oU3RYZWJUMWszUUFBQzhrMl9rIn0.eyJleHAiOjE3MTA3NzE0NzgsImlhdCI6MTcxMDc3MTE3OCwianRpIjoiNjA2MDM4NjItMDJmYi00ZjEwLWJiMzQtNGQ3MmUyMzkyNGY5IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL2F1dGgvcmVhbG1zL3NtYXJ0Y29udiIsImF1ZCI6WyJyZWFsbS1tYW5hZ2VtZW50IiwiYWNjb3VudCJdLCJzdWIiOiIzNWJhNDIyNi1lOTQ5LTQ5MjQtYmU2OS1mYTg0OWRkYzAxZDYiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiJjbGllbnQtZGhvYyIsInNlc3Npb25fc3RhdGUiOiIxODE4YjYwOC03MGRmLTRkN2QtODM2Ny0yNGViMTdiZjhlNTMiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbImh0dHA6Ly9sb2NhbGhvc3Q6ODA5MCJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsiTW9kUXRlIiwiUkIiLCJkZWZhdWx0LXJvbGVzLXNtYXJ0Y29udiIsIkdlc3RDYXJ0ZXMiLCJvZmZsaW5lX2FjY2VzcyIsImFkbWluIiwidW1hX2F1dGhvcml6YXRpb24iLCJQcmROdW0iLCJ1c2VyIiwiUHJkUGFwaWVyIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsicmVhbG0tbWFuYWdlbWVudCI6eyJyb2xlcyI6WyJ2aWV3LWlkZW50aXR5LXByb3ZpZGVycyIsInZpZXctcmVhbG0iLCJtYW5hZ2UtaWRlbnRpdHktcHJvdmlkZXJzIiwiaW1wZXJzb25hdGlvbiIsInJlYWxtLWFkbWluIiwiY3JlYXRlLWNsaWVudCIsIm1hbmFnZS11c2VycyIsInF1ZXJ5LXJlYWxtcyIsInZpZXctYXV0aG9yaXphdGlvbiIsInF1ZXJ5LWNsaWVudHMiLCJxdWVyeS11c2VycyIsIm1hbmFnZS1ldmVudHMiLCJtYW5hZ2UtcmVhbG0iLCJ2aWV3LWV2ZW50cyIsInZpZXctdXNlcnMiLCJ2aWV3LWNsaWVudHMiLCJtYW5hZ2UtYXV0aG9yaXphdGlvbiIsIm1hbmFnZS1jbGllbnRzIiwicXVlcnktZ3JvdXBzIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6ImVtYWlsIHByb2ZpbGUiLCJzaWQiOiIxODE4YjYwOC03MGRmLTRkN2QtODM2Ny0yNGViMTdiZjhlNTMiLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsIm5hbWUiOiJvdXNzYW1hIGVsIGJha2tvdXJpIiwicHJlZmVycmVkX3VzZXJuYW1lIjoib3Vzc2FtYSIsImxvY2FsZSI6ImVuIiwiZ2l2ZW5fbmFtZSI6Im91c3NhbWEiLCJmYW1pbHlfbmFtZSI6ImVsIGJha2tvdXJpIiwiZW1haWwiOiJvdXNzYW1hZWxiYWtrb3VyaUBnbWFpbC5jb20ifQ.Ap7L9b9phI-K4Hj3zQkFYHMBXj6eXn8NXP6Xxfele7XCuCX7RdHHqODiPJ5izTdDe8ytcTmUr7vkq47jlRJRhaXrDSGIIPItnzCo7dnqDc-wQs50kpz1Y5XufpdFVDIKpR2Bg0S7iUWdH59rmnghAgOyyJR4-YpU78SS9Jtco6OEqel0J4V0DsBGJYXOimbjmX0ErV-jF0wrY-xze8QGEb4IWOVIC3B4P4blx9uTW0Znrw-PT8Xx_w4-NHk-w2hjw6UG4LHtMMpN59r0tZivmyccwSgHqyEVjBlxyN78lnE7xNNOWFZqR83N1yjV7TFeA4yJVLv4KP4IuK5W0ve9pg',
//       refreshToken:
//         'eyJhbGciOiJIUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI1ODQ5OGQ2MS02MTE2LTRiOWYtYjZiYi0zMDM3ZmZhMjI0M2UifQ.eyJleHAiOjE3MTA3NzI5NzgsImlhdCI6MTcxMDc3MTE3OCwianRpIjoiZGIyODEyODYtYmIyMC00ZjRjLWIzNDctMjgxMzIyNDQyZWQ2IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL2F1dGgvcmVhbG1zL3NtYXJ0Y29udiIsImF1ZCI6Imh0dHA6Ly9sb2NhbGhvc3Q6ODA4MC9hdXRoL3JlYWxtcy9zbWFydGNvbnYiLCJzdWIiOiIzNWJhNDIyNi1lOTQ5LTQ5MjQtYmU2OS1mYTg0OWRkYzAxZDYiLCJ0eXAiOiJSZWZyZXNoIiwiYXpwIjoiY2xpZW50LWRob2MiLCJzZXNzaW9uX3N0YXRlIjoiMTgxOGI2MDgtNzBkZi00ZDdkLTgzNjctMjRlYjE3YmY4ZTUzIiwic2NvcGUiOiJlbWFpbCBwcm9maWxlIiwic2lkIjoiMTgxOGI2MDgtNzBkZi00ZDdkLTgzNjctMjRlYjE3YmY4ZTUzIn0.rMptvXg5J5CIfJk5ty8kc1qic6ItMLakXuuLYiEgQf0',
//       refreshExpiresIn: 1800,
//       tokenType: 'Bearer',
//       tokenExpiresIn: 300,
//     },
//     roles: null,
//   },
//   string:
//     '{roles=[ModQte, RB, default-roles-smartconv, GestCartes, offline_access, admin, uma_authorization, PrdNum, user, PrdPapier]}',
// }

export const addUser = async (user, roles) => {
  const token: {
    token: {
      accessToken: string
    }
    roles: string
  } = JSON.parse(localStorage.getItem('authentication'))

  console.log('user add ==>', user, roles)
  try {
    const response = await axios.post(authAPI +'/rbac/user', {
      headers: {
        Authorization: 'Bearer ' + token.token.accessToken,
      },
    })

    if (response.status === 200) {
      return true
    }
  } catch (error) {
    console.log('error add user ==>', error)
  }
}

export const getAxiosGet = async function (path: string): Promise<AxiosResponse> {

  try {
    const token: {
      token: {
        accessToken: string
      }
      roles: string
    } = JSON.parse(localStorage.getItem('authentication'))

    const response = await axios.get(backendAPI + path, {
      headers: {
        Authorization: 'Bearer ' + token.token.accessToken,
      },
    })

    if (response.status === 401) {
      Router.push('/auth/login')
      return
    }

    return response
  } catch (error) {
    if (error.response.status === 401) {
      Router.push('/auth/login')
      return
    }
    console.log('Error get method ==>', error)
  }
}

export const getAxiosPost = async function (path: string, data?,headers?): Promise<AxiosResponse> {
  try {
    const token: {
      token: {
        accessToken: string
      }
      roles: string
    } = JSON.parse(localStorage.getItem('authentication'))

    const response = await axios.post(backendAPI + path, data, {
      headers: {
        Authorization: 'Bearer ' + token.token.accessToken,
        ...headers
      },
    })
    
    if (response.status === 401) {
      Router.push('/auth/login')
      return
    }

    return response;
  } catch (error) {
    if (error.response.status === 401) {
      Router.push('/auth/login')
      return
    }
    console.error(error);
  }
}

export const getAxiosPut = async function (path: string, data?): Promise<AxiosResponse> {
  try {
    const token: {
      token: {
        accessToken: string
      }
      roles: string
    } = JSON.parse(localStorage.getItem('authentication'))

    const response = await axios.put(backendAPI + path, data, {
      headers: {
        Authorization: 'Bearer ' + token.token.accessToken,
      },
    })
    if (response.status === 401) {
      Router.push('/auth/login')
      return
    }
    return response;
  } catch (error) {
    if (error.response.status === 401) {
      Router.push('/auth/login')
      return
    }
    console.error(error);
  }
}


export const getAxiosDelete = async function (path: string): Promise<AxiosResponse> {
  try {
    const token: {
      token: {
        accessToken: string
      }
      roles: string
    } = JSON.parse(localStorage.getItem('authentication'))

    const response = await axios.delete(backendAPI + path, {
      headers: {
        Authorization: 'Bearer ' + token.token.accessToken,
      },
    })
    if (response.status === 401) {
      Router.push('/auth/login')
      return
    }
    return response;
  } catch (error) {
    if (error.response.status === 401) {
      Router.push('/auth/login')
      return
    }
    return error.response
  }
}