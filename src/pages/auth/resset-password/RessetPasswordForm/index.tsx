import {
  Box,
  Button,
  FormGroup,
  InputLabel,
  TextField,
  Typography,
  Link,
  CircularProgress,
} from '@mui/material'
import { Form, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import styles from './ressetpassword.module.scss'
import { useRouter } from 'next/router'

interface FormValues {
  confirmPassword: string
  password: string
}
const RessetPasswordForm = () => {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  //   const [error, setError] = useState(null)

  const router = useRouter()

  const submitRessetPassword = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setLoading(false)
    setSuccess(true)
  }

  useEffect(() => {
    if (loading) console.log('loading')
    if (success) console.log('success')
  }, [])

  return (
    <Box className={styles.ressetForm}>
      <Typography className={styles.title}>
        réinitialisation de votre mot de passe
      </Typography>

      <Box
        sx={{
          width: '500px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {!success && (
          <Formik
            initialValues={{ password: '', confirmPassword: '' }}
            onSubmit={async (values: FormValues, { setSubmitting }) => {
              // Here you can handle form submission, e.g., sending data to server
              await submitRessetPassword()
              console.log(values)
              setSubmitting(false)
            }}
          >
            {({ isSubmitting, values, errors, touched }) => (
              <Form
                style={{
                  display: 'flex',
                  width: '100%',
                  flexDirection: 'column',
                  gap: '12px',
                  marginTop: '15px',
                }}
              >
                <FormGroup>
                  <InputLabel htmlFor="password" className={styles.fieldTitle}>
                    Nouveau mot de passe
                  </InputLabel>
                  <TextField
                    type="text"
                    name="password"
                    onChange={() => {}}
                    onBlur={() => {}}
                    value={values.password}
                    error={!!errors.password && touched.password}
                    helperText={touched.password && errors.password}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    sx={{
                      '.MuiOutlinedInput-root': {
                        color: '#cbcbcb', // Set background color to white
                        borderColor: '#cbcbcb', // Set border color to lightgray
                      },
                      '.MuiOutlinedInput-notchedOutline': {
                        borderColor: 'white !important',
                      },
                    }}
                  />
                </FormGroup>
                <FormGroup>
                  <InputLabel
                    htmlFor="confirmPassword"
                    className={styles.fieldTitle}
                  >
                    Confirmation du mot de passe
                  </InputLabel>
                  <TextField
                    type="text"
                    name="confirmPassword"
                    onChange={() => {}}
                    onBlur={() => {}}
                    value={values.confirmPassword}
                    error={!!errors.confirmPassword && touched.confirmPassword}
                    helperText={
                      touched.confirmPassword && errors.confirmPassword
                    }
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    sx={{
                      '.MuiOutlinedInput-root': {
                        color: '#cbcbcb', // Set background color to white
                        borderColor: '#cbcbcb', // Set border color to lightgray
                      },
                      '.MuiOutlinedInput-notchedOutline': {
                        borderColor: 'white !important',
                      },
                    }}
                  />
                </FormGroup>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  disabled={isSubmitting}
                  style={{
                    marginTop: '10px',
                    height: '60px',
                    zIndex: 1000,
                  }}
                >
                  {isSubmitting ? <CircularProgress /> : 'Enregistrer'}
                </Button>
              </Form>
            )}
          </Formik>
        )}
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
            <Link onClick={() => router.push('/auth/login')}>
              Retour à la page de connexion
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default RessetPasswordForm
