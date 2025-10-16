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
import styles from './forgetpassword.module.scss'
import { useRouter } from 'next/router'

interface FormValues {
  email: string
}
const ForgetPasswordForm = () => {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  //   const [error, setError] = useState(null)

  const router = useRouter()

  const submitForgetPassword = async () => {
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
    <Box className={styles.forgetForm}>
      <Typography className={styles.title}>
        récupération de mot de passe
      </Typography>

      <Typography className={styles.subTitle}>
        {!success ? (
          <>
            Pour réinitialiser votre mot de passe, veuillez saisir l'adresse
            e-mail associée à votre compte. Nous vous enverrons un e-mail de
            vérification contenant les instructions nécessaires.
          </>
        ) : (
          <>
            Vous recevrez un e-mail contenant un lien sécurisé pour
            réinitialiser votre mot de passe.
          </>
        )}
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
            initialValues={{ email: '' }}
            onSubmit={async (values: FormValues, { setSubmitting }) => {
              // Here you can handle form submission, e.g., sending data to server
              await submitForgetPassword()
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
                  gap: '15px',
                  marginTop: '15px',
                }}
              >
                <FormGroup>
                  <InputLabel htmlFor="email" className={styles.fieldTitle}>
                    Adresse E-mail
                  </InputLabel>
                  <TextField
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={() => {}}
                    onBlur={() => {}}
                    value={values.email}
                    error={!!errors.email && touched.email}
                    helperText={touched.email && errors.email}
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
                  {isSubmitting ? <CircularProgress /> : 'Envoyer'}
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

export default ForgetPasswordForm
