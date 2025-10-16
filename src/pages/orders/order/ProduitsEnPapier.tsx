import { Box, Card, CardContent, FormGroup, InputLabel, Stack, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CustomButton from 'src/components/elements/CustomButton'
import CustomizedTable from 'src/components/elements/Table'
import TableLayout from 'src/components/layouts/tableLayout'
import { Column, Elements } from 'src/types'
import { StatusComponent } from 'src/utils'
import BorderColorIcon from '@mui/icons-material/BorderColor'
import { useAppDispatch } from 'src/redux/store'
import { fetchCommandeDetail } from 'src/redux/slices/commandesSlice'
import { getAxiosPut } from 'src/redux/apis'
import CustomPopup from 'src/components/elements/CustomPopup'
import styles from '../orders.module.scss'
import { format } from 'date-fns';

const ProduitsEnPapier = ({ idOrder, productP, status, papierArticlesStatus }) => {
  const [date, setDate] = useState<Date>()
  const [idChronopost, setIdChronopost] = useState<string>()
  const [openReadyModal, setOpenReadyModal] = useState<boolean>(false)
  const [openWarningModal, setOpenWarningModal] = useState<boolean>(false)
  const [warningMessage, setWarningMessage] = useState<string>("")

  useEffect(() => {
    if (status === 'READY' && papierArticlesStatus != 'READY') {
      const toreadyStatus = async () => {
        await getAxiosPut("orders/" + idOrder + "/articles/paper/toReadyStatus");
        dispatch(fetchCommandeDetail(idOrder));
      }
      toreadyStatus()
    }
  }, [status])

  const dispatch = useAppDispatch()
  interface CardHeader {
    elements: Elements[]
  }
  const columns: Column[] = [
    { name: 'idArticle', displayName: 'CODE ARTICLE', align: 'left' },
    { name: 'quantity', displayName: 'QTE', align: 'left', },
    { name: 'status', displayName: 'STATUT', align: 'left' },
    { name: 'action', displayName: 'Action', align: 'left' },
  ]

  const cardHeaderProduitsPapier: CardHeader = {
    elements: [
      status !== 'SHIPPED'
        ? {
          type: 'button',
          title: 'Expédier',
          icon: <BorderColorIcon />,
          style: {
            color: 'rgba(14, 88, 119, 0.3);',
            borderColor: 'rgba(14, 88, 119, 0.3);',
          },
          variant: 'outlined',
          disabled: status !== 'READY',
          onClick: async () => {
            toggleReadyModal()
          }
        }
        : undefined,
      {
        type: 'status',
        title: papierArticlesStatus,
      },
    ].filter(Boolean) as Elements[],
  }


  const toggleReadyModal = () => {
    setOpenReadyModal(!openReadyModal)
    setDate(null)
    setIdChronopost(null)
  }
  const toggleWarningModal = () => {
    setOpenWarningModal(!openWarningModal)
  }

  const handleReadyArticle = async () => {
    if (date != null && idChronopost != null) {
      const response = await getAxiosPut("orders/" + idOrder + "/articles/PAPER/shipping",
        {
          "cronopostTrackingId": idChronopost,
          "collectionDate": format(date, 'yyyy-MM-dd kk:mm:ss')
        }
      );
      setOpenReadyModal(false)
      dispatch(fetchCommandeDetail(idOrder))
      if (response?.data?.status === "003") {
        setWarningMessage(response?.data?.message)
        setOpenWarningModal(true)
      }
    } else {
      console.log('Date and Id should not be null');
    }
    setDate(null)
    setIdChronopost(null)
  }

  const handleDateChange = (e) => {
    setDate(e.target.value)
  }
  const handleIdChronopostChange = (e) => {
    setIdChronopost(e.target.value)
  }


  return (
    productP != null && productP.length > 0 ?
      <Box sx={{ width: '100%' }}>
        <Card sx={{ width: '100%', paddingLeft: '20px', paddingRight: '20px', borderRadius: '10px', }} >
          <CardContent>
            <Box sx={{ /* paddingTop: '20px', */ paddingBottom: '10px', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }} >
              <Typography fontSize={20} color={'#34538A'} fontWeight={900} sx={{ textTransform: 'uppercase', }} >
                Produits en papier
              </Typography>
              <Box sx={{ columnGap: '5%', display: 'flex', width: '50%', justifyContent: 'end', }} >
                {cardHeaderProduitsPapier?.elements &&
                  cardHeaderProduitsPapier.elements.map((element, index) =>
                    element.type === 'button' ? (
                      <CustomButton
                        key={'headerAction' + index}
                        height={'50px'}
                        icon={element?.icon}
                        iconPosition="left"
                        text={element?.title}
                        variant={element?.variant}
                        disabled={element?.disabled}
                        onClick={element?.onClick}
                      />
                    ) : element.type === 'status' ? (
                      StatusComponent(element.title)
                    ) : null,
                  )}
              </Box>
            </Box>

            <TableLayout>
              <CustomizedTable
                data={productP}
                columns={columns}
                headerCellProps={{}}
              />
            </TableLayout>
          </CardContent>
        </Card>
        <CustomPopup
          open={openReadyModal}
          title="Expédier"
          type={'modification'}
          handleClose={toggleReadyModal}
          onSubmit={handleReadyArticle}
        >
          <Box sx={{ width: '100%', justifyContent: 'center', }} >
            <Box sx={{ padding: '0px 30px', }} >
              <Stack direction={'column'} >
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={'idChronopost'} className={styles.title}>
                    ID Chronopost
                  </InputLabel>
                  <TextField
                    type="text"
                    name={'idChronopost'}
                    placeholder="----------"
                    onChange={handleIdChronopostChange}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    disabled={false}
                  />
                </FormGroup>
                <FormGroup sx={{ width: '100%' }}>
                  <InputLabel htmlFor={'date'} className={styles.title}>
                    Date et Heure du Prélèvement
                  </InputLabel>
                  <TextField
                    type="datetime-local"
                    name={'date'}
                    placeholder="--/--/---- - --:--"
                    onChange={handleDateChange}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    disabled={false}
                  />
                </FormGroup>
              </Stack>
            </Box>
          </Box>
        </CustomPopup>
        <CustomPopup
          open={openWarningModal}
          title="Warning"
          type={'warning'}
          handleClose={toggleWarningModal}
        >
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', }} >
            <Box sx={{ padding: '20px 120px', }} >
              <Typography align="center">
                {warningMessage}
              </Typography>
            </Box>
          </Box>
        </CustomPopup>
      </Box> : <></>
  )
}

export default ProduitsEnPapier
