import React from 'react'
import TemporaryDrawer from '../../components/elements/Drawer'
import styles from './situationstock.module.scss'
import CustomDivider from '../../components/elements/Divider'
import Article from '../orders/Article'
import Information from '../orders/Information'
import Export2 from 'src/assets/icons/Export2'
import CustomButton from 'src/components/elements/CustomButton'
import Pen from 'src/assets/icons/Pen'
import Delete from 'src/assets/icons/Delete'
import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { StockArticles } from 'src/redux/slices/stockSlice'
import { checkNullOrEmpty } from 'src/utils'

const AppBaseUrl = process.env.NEXT_PUBLIC_BASE_URL + 'api/articles/files';
const SituationStockDetails: React.FC<{ openDragger: boolean, onClose: () => void, selectedRow: StockArticles }>
  = ({ openDragger, onClose, selectedRow }) => {
  const router = useRouter()

  const createModifyButton = () => (
    <CustomButton
      bgColor="#FFC671"
      color="white"
      width="fit-content"
      height="34px"
      onClick={() => router.push(`/situationstock/carte/${selectedRow?.id}`)}
      icon={<Pen />}
    />
  )
  const createDeleteButton = () => (
    <CustomButton
      bgColor="#E78282"
      color="white"
      height="34px"
      icon={<Delete />}
    />
  )

  const createExportButton = () => (
    <CustomButton
      bgColor="#F3F3F3"
      color="#0E5877"
      width="120px"
      icon={<Export2 />}
      text={'Exporter'}
      variant="outlined"
      hidden = {true}
    />
  )

  const elements = () => {
    return (
      <>
        {createExportButton()}
        {createModifyButton()}
        {createDeleteButton()}
      </>
    )
  }

  return (
    <TemporaryDrawer
      open={openDragger}
      onClose={onClose}
      title={`Produit #${selectedRow?.code}`}
      elements={elements}
    >
      <Box className={styles.topSection}>
        <Box>
          <Box sx={{ display: 'flex', gap: '35px' }}>
            <Box>
              <Image
                alt="carteImage"
                width={150}
                height={150}
                src={AppBaseUrl + selectedRow?.urlPreview}
              />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px', }} >
              <Typography variant="inherit" gutterBottom sx={style.title}>
                Titre
              </Typography>
              <Typography variant="body1" gutterBottom sx={style.value}>
                {selectedRow?.title}
              </Typography>
              <Typography variant="inherit" gutterBottom sx={style.title}>
                Catégorie
              </Typography>
              <Typography variant="body1" gutterBottom sx={style.value}>
                {selectedRow?.categoryProductLabel}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'space-between', gap: '10px', marginTop: '20px', width: '100%', }} >
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', gap: '10px', paddingRight: '10px', paddingLeft: '10px', }} >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px',width:'50%' }} >
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  Publication
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.publishedOn)}
                </Typography>
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  Type
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.type)}
                </Typography>
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  Prix
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.unitPrice)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px', with:'50%'}} >
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  échelle
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.previewScale)}
                </Typography>
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  qte
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.quantity)}
                </Typography>
                <Typography variant="inherit" gutterBottom sx={style.title}>
                  Devise
                </Typography>
                <Typography variant="body1" gutterBottom sx={style.value}>
                  {checkNullOrEmpty(selectedRow?.currency)}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className={styles.bottomSection}>
        <Box sx={{ width: '80%' }}>
          <CustomDivider label="coordonées" />

          <Article>
            <Information data={selectedRow} displayType={'coin-sud-ouest'} />
          </Article>
          <Article>
            <Information data={selectedRow} displayType={'coin-nord-est'} />
          </Article>
        </Box>
      </Box>
    </TemporaryDrawer>
  )
}

export default SituationStockDetails

const style = {
  title: {
    fontFamily: `'Inter', sans-serif`,
    fontSize: '11px',
    fontWeight: 700,
    lineHeight: '16px',
    letterSpacing: '0.05em',
    textAlign: 'left',
    color: '#2d4b7f',
    textTransform: 'uppercase',
  },
  value: {
    fontFamily: `'Inter', sans-serif`,
    fontSize: '15px',
    fontWeight: 600,
    lineHeight: '20px',
    letterSpacing: '0em',
    textAlign: 'left',
    textTransform: 'uppercase',
    color: '#2d3748',
  },
}
