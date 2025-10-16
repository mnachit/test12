import React, { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/router'
import { Formik, FormikHelpers } from 'formik'
import { TextField, FormGroup, Stack, InputLabel, Box } from '@mui/material'
import Image from 'next/image'
import CustomButton from 'src/components/elements/CustomButton'
import Export from 'src/assets/icons/Export'
import CustomDivider from 'src/components/elements/Divider'
import { StockArticles } from 'src/redux/slices/stockSlice'
import SelectMui from 'src/components/elements/Select/Select'
import { StockArticleMap } from 'src/constants'
import { getAxiosPost, getAxiosPut } from 'src/redux/apis'
import { RootState, useAppSelector } from 'src/redux/store'
import { getTypeByCategory } from 'src/utils'

interface FormValues {
  titre: string
  categorie: string
  echelle: string
  type: string
  qte: string
  publication: string
  nordEstLatSud: string
  nordEstLongOuest: string
  sudOuestLatSud: string
  sudOuestLongOuest: string
  quantity: number
}

interface FormProps {
  data?: StockArticles
}

const AppBaseUrl = process.env.NEXT_PUBLIC_BASE_URL + 'api/articles/files';

const Form: React.FC<FormProps> = ({ data }) => {
  const categories = useAppSelector((state: RootState) => state.categories.data)
  const router = useRouter()
  const [quantity, setQuantity] = useState(null)
  const hiddenFileInput = useRef(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [hasImageChanged, setHasImageChanged] = useState(false)

  useEffect(() => {
    if (data && data.quantity) {
      setQuantity(data.quantity)
    }
    if (data && data.urlPreview) {
      setImagePreview(AppBaseUrl + data.urlPreview)
    }
  }, [data])

  const uploadFiles = async (articleId: number) => {
    if (!selectedFile || !hasImageChanged) {
      console.log('No new file to upload')
      return
    }

    const formData = new FormData()
    formData.append('file', selectedFile, data.code + selectedFile.name.substring(selectedFile.name.lastIndexOf('.')))
    
    try {
      const response = await getAxiosPost(`articles/${articleId}/upload`, formData, {
        headers: {
          "Content-type": "multipart/form-data",
        },
      })
      console.log('Upload success:', response.data)
      return response.data
    } catch (err) {
      console.error('Upload error:', err)
      throw err
    }
  }

  const handleUploadClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner une seule image.')
        return
      }

      setSelectedFile(file)
      setHasImageChanged(true)

      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const initialValues = {}
  const isDisabled = true;
  initialValues[StockArticleMap.id] = data ? data.id : '';
  initialValues[StockArticleMap.code] = data ? data.code : '';
  initialValues[StockArticleMap.codeIso] = data ? data.codeIso : '';
  initialValues[StockArticleMap.titre] = data ? data.title : '';
  initialValues[StockArticleMap.type] = data ? data.type : '';
  initialValues[StockArticleMap.publication] = data ? data.publishedOn : '';
  initialValues[StockArticleMap.edition] = data ? data.edition : '';
  initialValues[StockArticleMap.echelle] = data ? data.previewScale : '';
  initialValues[StockArticleMap.urlPreview] = data ? data.urlPreview : '';
  initialValues[StockArticleMap.unitPrice] = data ? data.unitPrice : '';
  initialValues[StockArticleMap.currency] = data ? data.currency : 'MAD';
  initialValues[StockArticleMap.averageLatitude] = data ? data.averageLatitude : '';
  initialValues[StockArticleMap.sudOuestLatSud] = data ? data.sudOuestLatSud : '';
  initialValues[StockArticleMap.sudOuestLongOuest] = data ? data.sudOuestLongOuest : '';
  initialValues[StockArticleMap.nordEstLatSud] = data ? data.nordEstLatSud : '';
  initialValues[StockArticleMap.nordEstLongOuest] = data ? data.nordEstLongOuest : '';
  initialValues[StockArticleMap.categorie] = data ? data.categoryProduct : '';
  initialValues[StockArticleMap.qte] = data ? data.quantity : '';
  initialValues[StockArticleMap.label] = data ? data.label : '';

  return (
    <Box
      sx={{
        width: '80%',
        borderRadius: '10px',
        backgroundColor: '#FFFFFF',
        marginTop: '-60px',
        padding: '10px 65px',
      }}
    >
      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        validate={(values: FormValues) => {
          const errors: Partial<FormValues> = {}
          if (values.quantity < 0) {
            setQuantity(0)
          }
          else {
            setQuantity(values.quantity)
          }
          return errors
        }}
        onSubmit={(values: FormValues, { setSubmitting }: FormikHelpers<FormValues>,) => {
          setTimeout(() => {
            alert(JSON.stringify(values, null, 2))
            setSubmitting(false)
          }, 400)
        }
        }
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <Stack direction={'row'} spacing={12} sx={{ padding: '25px' }}>
              <Stack
                direction={'column'}
                spacing={1}
                sx={{
                  display: 'flex',
                }}
              >
                {imagePreview ? (
                  <Image
                    alt="carteUpload"
                    src={imagePreview}
                    width={170}
                    height={160}
                    style={{
                      width: '100%',
                      height: '82%',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: hasImageChanged ? '3px solid #4CAF50' : '1px solid #ddd',
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: '170px',
                      height: '160px',
                      backgroundColor: '#f0f0f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                      border: '2px dashed #ccc',
                    }}
                  >
                    <span style={{ color: '#999' }}>Pas d'image disponible</span>
                  </Box>
                )}
                
                <CustomButton
                  icon={<Export />}
                  bgColor="#95B1C2ED"
                  color="white"
                  width="100%"
                  height="50px"
                  text={hasImageChanged ? "Image sélectionnée ✓" : "Uploader Image"}
                  onClick={() => { hiddenFileInput.current.click(); }}
                />
                
                <input
                  type='file'
                  accept='image/*'
                  onChange={handleUploadClick}
                  style={{ display: 'none' }}
                  ref={hiddenFileInput}
                />
                
                {hasImageChanged && (
                  <span style={{ 
                    fontSize: '11px', 
                    color: '#4CAF50', 
                    textAlign: 'center',
                    fontWeight: 'bold' 
                  }}>
                    ✓ L'image sera téléchargée lors de l'enregistrement.
                  </span>
                )}
              </Stack>
              
              <Stack direction={'column'} spacing={1} useFlexGap flexWrap="wrap" width={'70%'} >
                <Stack direction={'row'} spacing={2}>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.code} sx={titleStyle}>
                      Code
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.code}
                      placeholder="Code"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.code]}
                      error={!!errors[StockArticleMap.code] && touched[StockArticleMap.code]}
                      helperText={touched[StockArticleMap.code] && errors[StockArticleMap.code]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      disabled={values[StockArticleMap.id] != ''}
                    />
                  </FormGroup>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.titre} sx={titleStyle}>
                      TITRE
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.titre}
                      placeholder="Titre"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.titre]}
                      error={!!errors[StockArticleMap.titre] && touched[StockArticleMap.titre]}
                      helperText={touched[StockArticleMap.titre] && errors[StockArticleMap.titre]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  </FormGroup>
                </Stack>
                <Stack direction={'row'} spacing={2}>
                  <FormGroup sx={{ width: '100%', gap: 2 }}>
                    <InputLabel htmlFor={StockArticleMap.categorie} sx={titleStyle}>
                      Catégorie
                    </InputLabel>
                    <SelectMui
                      label={"Veuillez sélectionner une catégorie"}
                      isValue={true}
                      value={values[StockArticleMap.categorie]}
                      handleChange={handleChange}
                      name={StockArticleMap.categorie}
                      items={categories}
                      isDisabled={values[StockArticleMap.id] != ''}
                    />
                  </FormGroup>
                </Stack>
                <Stack direction={'row'} spacing={2}>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.echelle} sx={titleStyle}>
                      Echelle
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.echelle}
                      placeholder="echelle"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.echelle]}
                      error={!!errors[StockArticleMap.echelle] && touched[StockArticleMap.echelle]}
                      helperText={touched[StockArticleMap.echelle] && errors[StockArticleMap.echelle]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  </FormGroup>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.publication} sx={titleStyle}>
                      publication
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.publication}
                      placeholder="Publication"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.publication]}
                      error={!!errors[StockArticleMap.publication] && touched[StockArticleMap.publication]}
                      helperText={touched[StockArticleMap.publication] && errors[StockArticleMap.publication]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  </FormGroup>
                </Stack>
                <Stack direction={'row'} spacing={2}>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.type} sx={titleStyle}>
                      Type
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.type}
                      placeholder="Type"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={getTypeByCategory(values[StockArticleMap.categorie])}
                      error={!!errors[StockArticleMap.type] && touched[StockArticleMap.type]}
                      helperText={touched[StockArticleMap.type] && errors[StockArticleMap.type]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      disabled={isDisabled}
                    />
                  </FormGroup>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.qte} sx={titleStyle}>
                      QTE
                    </InputLabel>
                    <TextField
                      type="number"
                      name={StockArticleMap.qte}
                      placeholder="Qte"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={quantity}
                      error={!!errors[StockArticleMap.qte] && touched[StockArticleMap.qte]}
                      helperText={touched[StockArticleMap.qte] && errors[StockArticleMap.qte]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  </FormGroup>
                </Stack>
                <Stack direction={'row'} spacing={2} sx={{ paddingBottom: '30px' }}>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.unitPrice} sx={titleStyle}>
                      Prix
                    </InputLabel>
                    <TextField
                      type="number"
                      name={StockArticleMap.unitPrice}
                      placeholder="Prix"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.unitPrice]}
                      error={!!errors[StockArticleMap.unitPrice] && touched[StockArticleMap.unitPrice]}
                      helperText={touched[StockArticleMap.unitPrice] && errors[StockArticleMap.unitPrice]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  </FormGroup>
                  <FormGroup sx={{ width: '100%' }}>
                    <InputLabel htmlFor={StockArticleMap.currency} sx={titleStyle}>
                      Devise
                    </InputLabel>
                    <TextField
                      type="text"
                      name={StockArticleMap.currency}
                      placeholder="Devise"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values[StockArticleMap.currency]}
                      error={!!errors[StockArticleMap.currency] && touched[StockArticleMap.currency]}
                      helperText={touched[StockArticleMap.currency] && errors[StockArticleMap.currency]}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      disabled={true}
                    />
                  </FormGroup>
                </Stack>
              </Stack>
            </Stack>
            
            <Stack sx={{ padding: '25px' }}>
              <CustomDivider label="coordonées - coin sud-ouest" align="left" />
              <Stack direction={'row'} spacing={5} sx={{ paddingTop: '10px' }}>
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={StockArticleMap.sudOuestLatSud} sx={titleStyle}>
                    LAT.SUD
                  </InputLabel>
                  <TextField
                    type="text"
                    name={StockArticleMap.sudOuestLatSud}
                    placeholder="LAT.SUD"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values[StockArticleMap.sudOuestLatSud]}
                    error={
                      !!errors[StockArticleMap.sudOuestLatSud] &&
                      touched[StockArticleMap.sudOuestLatSud]
                    }
                    helperText={
                      touched[StockArticleMap.sudOuestLatSud] &&
                      errors[StockArticleMap.sudOuestLatSud]
                    }
                    variant="outlined"
                    fullWidth
                    margin="normal"
                  />
                </FormGroup>
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={StockArticleMap.sudOuestLongOuest} sx={titleStyle}>
                    LONG.OUEST
                  </InputLabel>
                  <TextField
                    type="text"
                    name={StockArticleMap.sudOuestLongOuest}
                    placeholder="LONG. OUEST"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values[StockArticleMap.sudOuestLongOuest]}
                    error={
                      !!errors[StockArticleMap.sudOuestLongOuest] &&
                      touched[StockArticleMap.sudOuestLongOuest]
                    }
                    helperText={
                      touched[StockArticleMap.sudOuestLongOuest] &&
                      errors[StockArticleMap.sudOuestLongOuest]
                    }
                    variant="outlined"
                    fullWidth
                    margin="normal"
                  />
                </FormGroup>
              </Stack>
            </Stack>
            
            <Stack sx={{ paddingLeft: '25px', paddingRight: '25px' }}>
              <CustomDivider label="COORDONNÉES - COIN NORD-EST" align="left" />
              <Stack direction={'row'} spacing={5} sx={{ paddingTop: '10px' }}>
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={StockArticleMap.nordEstLatSud} sx={titleStyle}>
                    LAT.SUD
                  </InputLabel>
                  <TextField
                    type="text"
                    name={StockArticleMap.nordEstLatSud}
                    placeholder="LAT.NORD"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values[StockArticleMap.nordEstLatSud]}
                    error={
                      !!errors[StockArticleMap.nordEstLatSud] &&
                      touched[StockArticleMap.nordEstLatSud]
                    }
                    helperText={
                      touched[StockArticleMap.nordEstLatSud] &&
                      errors[StockArticleMap.nordEstLatSud]
                    }
                    variant="outlined"
                    fullWidth
                    margin="normal"
                  />
                </FormGroup>
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={StockArticleMap.nordEstLongOuest} sx={titleStyle}>
                    LONG.OUEST
                  </InputLabel>
                  <TextField
                    type="text"
                    name={StockArticleMap.nordEstLongOuest}
                    placeholder="LONG.EST"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values[StockArticleMap.nordEstLongOuest]}
                    error={
                      !!errors[StockArticleMap.nordEstLongOuest] &&
                      touched[StockArticleMap.nordEstLongOuest]
                    }
                    helperText={
                      touched[StockArticleMap.nordEstLongOuest] &&
                      errors[StockArticleMap.nordEstLongOuest]
                    }
                    variant="outlined"
                    fullWidth
                    margin="normal"
                  />
                </FormGroup>
              </Stack>
            </Stack>
            
            <Stack
              sx={{
                padding: '25px',
                display: 'flex',
                flexDirection: 'row',
                gap: '15px',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
              }}
            >
              <CustomButton
                bgColor="#F3F3F3"
                color="#565656"
                width="150px"
                height="50px"
                text={'Annuler'}
                onClick={() => { router.push(`/situationstock`) }}
              />
              <CustomButton
                bgColor="#3881A1"
                color="white"
                width="150px"
                height="50px"
                text={'Enregistrer'}
                onClick={async () => {
                  const id = values[StockArticleMap.id]
                  
                  try {
                    let articleId = id
                    
                    if (id === "") {
                      const response = await getAxiosPost('refProducts', values)
                      articleId = response.data 
                    } else {
                      await getAxiosPut('refProducts/' + id, values)
                    }
                    
                    if (hasImageChanged && articleId) {
                      await uploadFiles(articleId)
                    }
                    
                    router.push(`/situationstock`)
                  } catch (error) {
                    console.error('Error saving:', error)
                    alert(`Une erreur s'est produite lors de l'enregistrement.`)
                  }
                }}
              />
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  )
}

export default Form

const titleStyle = {
  fontFamily: `'Inter', sans-serif`,
  fontWeight: 700,
  fontSize: '13px',
  lineHeight: '18.76px',
  letterSpacing: '5%',
  color: '#2D4B7F',
}