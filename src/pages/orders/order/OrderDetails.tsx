import React, { useEffect, useState, useRef } from 'react'
import { Box, FormGroup, InputAdornment, InputLabel, Stack, TextField } from '@mui/material'
import { DetailsCommande, fetchCommandeDetail } from 'src/redux/slices/commandesSlice'
import CordoneesClient from './CordoneesClient'
import InfoPaiement from './InfoPaiement'
import ProduitsNumeriques from './ProduitsNumeriques'
import ProduitsEnPapier from './ProduitsEnPapier'
import { StatusComponent, determineOverallStatus, nextStatus } from 'src/utils'
import CustomPopup from 'src/components/elements/CustomPopup'
import { getAxiosPost, getAxiosPut } from 'src/redux/apis'
import CustomButton from 'src/components/elements/CustomButton'
import { KeyboardArrowRight } from '@mui/icons-material'
import { useAppDispatch } from 'src/redux/store'
import { Status } from 'src/constants'
import styles from '../orders.module.scss'
import { format } from 'date-fns';
import Export from 'src/assets/icons/Export'

interface OrderDetailsProps {
  data: DetailsCommande
}

// const STATUS_IDLE = 0
// const STATUS_UPLOADING = 1

const OrderDetails: React.FC<OrderDetailsProps> = ({ data }) => {
  const [productP, setProductP] = useState([])
  const [productN, setProductN] = useState([])
  const [delai, setDelai] = useState<number>()
  const [openReadyModal, setOpenReadyModal] = useState<boolean>(false)
  const [selectedArticleId, setSelectedArticleId] = useState<number>()
  const productPOverAllStatus = determineOverallStatus(productP)
  const productNOverAllStatus = determineOverallStatus(productN)
  const [files, setFiles] = useState<FileList | []>([]);
  // const [status, setStatus] = useState(STATUS_IDLE)
  const dispatch = useAppDispatch()
  const hiddenFileInput = useRef(null);


  const renderFileList = () => {
    if (files.length == 0) {
      return <></>
    } else {
      return (<ol style={{ height: '50px', width: '100%', overflowY: 'auto', overflowX: 'hidden', color: '#d6d6d6' }} >
        {Array.from(files).map((f, i) => (
          <li key={i}>{f.name}</li>
        ))}
      </ol>)
    }
  }

  const actionn = (label, disabled, idArticle, status, type) => {
    return (
      <>
        {actionButton(
          label,
          '#BAD2D9',
          async () => {
            if (type === "PAPER") {
              await getAxiosPut("articles/" + idArticle + "/status/" + status)
              dispatch(fetchCommandeDetail(data?.id))
            } else {
              if (status === Status.BEING_PROCESSED) {
                await getAxiosPut("articles/" + idArticle + "/status/" + status)
                dispatch(fetchCommandeDetail(data?.id))
              } else if (status === Status.READY) {
                toggleReadyModal(idArticle)
              }
            }

          },
          disabled,
        )}
      </>
    );
  }

  useEffect(() => {
    if (data) {
      const produitsPapier = []
      const produitsNumerique = []
      // Iterate over the articles array and categorize items based on status
      data?.articles?.forEach((article) => {
        const { code, label, disabled } = nextStatus(article?.status)
        if (article.refProductType === 'PAPER') {
          produitsPapier.push({
            idArticle: article.refIdElement, // + " (" + article.idArticle + ")",
            status: StatusComponent(article.status),
            quantity: article.quantity,
            action: () => { return actionn(label, disabled, article.id, code, "PAPER") }
          })
        } else if (article.refProductType?.startsWith('DIGITAL')) {
          produitsNumerique.push({
            idArticle: article.refIdElement, //+ " (" + article.idArticle + ")",
            status: StatusComponent(article.status),
            downloadURL: article.digitalPrdShippingInfo?.downloadURL?.substring(0, 25) + "...",
            expirationDate: article.digitalPrdShippingInfo?.expirationDate,
            action: () => { return actionn(label, disabled, article.id, code, "DIGITAL") }
          })
        }
      })
      setProductP(produitsPapier)
      setProductN(produitsNumerique)
    }
  }, [data])

  const toggleReadyModal = (id: number) => {
    setOpenReadyModal(!openReadyModal)
    setSelectedArticleId(id)
  }
  const handleReadyArticle = async () => {
    if (delai != null && delai > 0) {
      await getAxiosPut(
        "articles/" + selectedArticleId + "/status/" + Status.READY,
        { "expirationDate": addDays(new Date(), Number(delai)) })
      setOpenReadyModal(false)
      dispatch(fetchCommandeDetail(data?.id))
    } else {
      console.log('delai should be greater than 0');
    }
  }
  const handleDelaiChange = (e) => {
    setDelai(e.target.value)
  }
  // Function to Add days to current date
  function addDays(date: Date, days: number) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    return format(newDate, 'yyyy-MM-dd kk:mm:ss');
  }

  //************ Upload file ******************/
  const uploadFiles = async (data) => {
    // setStatus(STATUS_UPLOADING)
    await getAxiosPost('articles/' + selectedArticleId + '/upload', data, {
      headers: {
        "Content-type": "multipart/form-data",
      },
    }
    )
      .then((res) => res.data)
      .then((data) => console.log(data))
      .catch((err) => console.error(err))
    // .finally(() => setStatus(STATUS_IDLE))
  }


  const packFiles = (files: FileList | []) => {
    const data = new FormData()
    Array.from(files).forEach((file) => {
      data.append('file', file, file.name)
    })
    return data
  }
  const handleUploadClick = (e) => {
    setFiles(e.target.files)
    const uploadedFiles = e.target.files
    console.log(uploadedFiles.length);
    if (uploadedFiles.length) {
      const data = packFiles(uploadedFiles)
      uploadFiles(data)
    }
  }
  // const getButtonStatusText = () => (
  //   (status === STATUS_IDLE) ?
  //     'Envoyer' :
  //     <img src="./load.svg" />
  // )


  return (
    <>
      <Box style={{ position: 'absolute', left: '50%', top: '-255px', transform: 'translate(-50%, 180px)', width: '92%', height: 'auto', display: 'flex', justifyContent: 'center', }} >
        <Box sx={{ width: '100%', margin: '26px 0px 0px 10px', display: 'flex', justifyContent: 'space-between', flexDirection: 'row', flexWrap: 'wrap', rowGap: '30px', columnGap: '20px', }} >
          <Box sx={{ width: { sm: '100%', md: '68%' }, display: 'flex', flexDirection: 'row', flexWrap: 'wrap', rowGap: '20px', }} >
            <ProduitsEnPapier
              idOrder={data?.id}
              productP={productP}
              status={productPOverAllStatus}
              papierArticlesStatus={data?.papierArticlesStatus}
            />
            <ProduitsNumeriques
              idOrder={data?.id}
              productN={productN}
              status={productNOverAllStatus}
              digitalArticlesStatus={data?.digitalArticlesStatus}
            />
          </Box>
          <Box sx={{ width: { sm: '100%', md: '27%' }, display: 'flex', flexDirection: 'column', flexWrap: 'wrap', rowGap: '10px', }} >
            <CordoneesClient data={data} />
            <InfoPaiement data={data} />
          </Box>
        </Box>
      </Box>
      <CustomPopup
        open={openReadyModal}
        title="Expédier"
        type={'modification'}
        handleClose={toggleReadyModal}
        onSubmit={handleReadyArticle}
        selectedId={selectedArticleId}
      >
        <Box sx={{ width: '100%', justifyContent: 'center', }} >
          <Box sx={{ padding: '0px 30px', }} >
            <Stack direction={'column'} >
              <FormGroup sx={{ width: '100%' }}>
                <InputLabel htmlFor={'url'} className={styles.title}>
                  URL
                </InputLabel>
                <TextField
                  type="text"
                  name={'url'}
                  placeholder={files.length == 0 ? "No file choosen" : ""}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  disabled={true}
                  InputProps={{
                    sx: { marginRight:'20px', '& .MuiInputBase-input': { width: '0%', paddingRight:'0px' } },
                    startAdornment: (
                      <InputAdornment position="start" sx={{ width: '100%', marginRight:'0px', }} >
                        {renderFileList()}
                      </InputAdornment>
                    ),
                  }}
                />

                <CustomButton
                  icon={<Export />}
                  bgColor="#95B1C2ED"
                  color="white"
                  width="100%"
                  height="30px"
                  text="Uploader Image"
                  margin='0px 0px 20px 0px'
                  onClick={() => { hiddenFileInput.current.click(); }}
                />

                <input
                  type='file'
                  accept='image/*'
                  multiple
                  onChange={(e) => handleUploadClick(e)}
                  style={{ display: 'none' }}
                  ref={hiddenFileInput}
                />
                {/* <button
                  style={{ width: 'fit-content', marginBottom: '20px' }}
                  onClick={handleUploadClick}
                  disabled={status === STATUS_UPLOADING}>
                  {getButtonStatusText()}
                </button> */}

              </FormGroup>
              <FormGroup sx={{ width: '100%' }}>
                <InputLabel htmlFor={'delai'} className={styles.title}>
                  Délai de téléchargement
                </InputLabel>
                <TextField
                  type="number"
                  name={'delai'}
                  placeholder="XX"
                  onChange={handleDelaiChange}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  disabled={false}
                  InputProps={{
                    sx: { flexDirection: 'row-reverse' },
                    startAdornment: (
                      <InputAdornment position="end" >
                        <div style={{ padding: '0px 40px', backgroundColor: '#e2e8f0', color: '#abb8c8', height: '54px', display: 'flex', alignItems: 'center' }}>Jours</div>
                      </InputAdornment>
                    ),
                  }}
                />
              </FormGroup>
            </Stack>
          </Box>
        </Box>
      </CustomPopup>
    </>
  )
}

export default OrderDetails

const actionButton = (
  buttonText: string,
  buttonColor: string,
  onClickHandler: () => void,
  disabled?: boolean,
) => {
  return (
    <CustomButton
      bgColor={disabled ? '#F7F7F7' : buttonColor}
      variant={disabled ? 'outlined' : 'contained'}
      color={disabled ? buttonColor : 'white'}
      height="40px"
      width='-webkit-fill-available'
      icon={<KeyboardArrowRight />}
      iconPosition="right"
      onClick={onClickHandler}
      text={buttonText}
      disabled={disabled}
    />
  )
}

