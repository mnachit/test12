import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import {
  TextField,
  Button,
  Typography,
  Link,
  Box,
  // FormGroup,
  // InputLabel,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material'

import styles from './login.module.scss'
import { useRouter } from 'next/router'
import axios from 'axios'

interface FormValues {
  username: string
  password: string
}

const LoginForm: React.FC = () => {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const signin = async (values) => {
    try {

      const authAPI = process.env.NEXT_PUBLIC_BASE_URL_AUTH;

      const test = await axios.get(
        `${authAPI}/rbac/authenticate?username=${values?.username}&password=${values?.password}`
      )
      if (test.data) {
        setSuccess('Authentication successful!')
        setOpen(true)
        localStorage.setItem('authentication', JSON.stringify(test.data))
        if (localStorage.getItem('authentication')) {
          router.push('/orders')
        }
      }
    } catch (error) {
      console.log('error', error.message)
      setOpen(true)
      setError(error.message)
      return error.data
    }
  }

  return (
    <Box className={styles.loginForm}>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={() => setOpen(false)}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity={success ? 'success' : error ? 'error' : 'error'}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {error && error}
          {success && success}
        </Alert>
      </Snackbar>
      <Typography className={styles.title}>Consultez vos commandes</Typography>
      <Formik
        initialValues={{ username: '', password: '' }}
        onSubmit={async (values: FormValues, { setSubmitting }) => {
          console.log(values)
          setSubmitting(true)
          await signin(values)
          setSubmitting(false)
        }}
      >
        {({ isSubmitting }) => (
          <Form style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px', }} >
            <div className={styles.block}>
              <label className={styles.label} htmlFor="username">Login</label>
              <Field
                type="text"
                name="username"
                placeholder="Email"
                as={TextField}
                variant="outlined"
                fullWidth
                className={styles.field}
              />
              <ErrorMessage name="username" component="div" />
            </div>
            <div className={styles.block}>
              <label  className={styles.label} htmlFor="password">Mot de passe</label>
              <Field 
                type="password"
                name="password"
                placeholder="Password"
                as={TextField}
                variant="outlined"
                fullWidth
                className={styles.field}
              />
              <ErrorMessage name="password" component="div" />
            </div>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={isSubmitting}
              style={{
                marginTop: '10px',
                height: '60px',
              }}
            >
              {isSubmitting ? <CircularProgress /> : 'Se Connecter'}
            </Button>
          </Form>
        )}
      </Formik>
      {/* Additional content such as forgot password link */}
      <Box
        sx={{
          margin: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography>
          <Link onClick={() => router.push('/auth/forget-password')}>
            Mot de passe oublié ?
          </Link>
        </Typography>
      </Box>
    </Box>
  )
}

export default LoginForm
