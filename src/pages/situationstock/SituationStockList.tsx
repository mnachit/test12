import React, { useEffect, useState } from 'react'
import CustomizedTable from '../../components/elements/Table'
import TableLayout from '../../components/layouts/tableLayout'
import CustomButton from '../../components/elements/CustomButton'
import Eye from '../../assets/icons/Eye'
import Pen from '../../assets/icons/Pen'
import Delete from '../../assets/icons/Delete'

import styles from './situationstock.module.scss'

import { useRouter } from 'next/router'
import { Card, Box, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, SelectChangeEvent, Typography, } from '@mui/material'
import { Search } from '@mui/icons-material'
import { fetchCategory, fetchStock, StockArticles } from 'src/redux/slices/stockSlice'
import { RootState, useAppDispatch, useAppSelector } from 'src/redux/store'
import { Column } from 'src/types'
import SelectMui from 'src/components/elements/Select/Select'
// import PaginationTable from 'src/components/elements/Table pagination'
import CustomPopup from 'src/components/elements/CustomPopup'
import PaginationTable from 'src/components/elements/Table pagination'
import { StockArticleMap } from 'src/constants'
import { getAxiosDelete } from 'src/redux/apis'

interface SituationStockListProps {
  handleDetailsClick: (data: StockArticles) => void // Replace 'any' with more specific type if possible
}

const SituationStockList: React.FC<SituationStockListProps> = ({
  handleDetailsClick,
}) => {
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openWarningDeleteModal, setOpenWarningDeleteModal] = useState<boolean>(false)
  const [selectedProductId, setSelectedProductId] = useState<number>()

  const toggleDeleteModal = (id: number) => {
    setOpenModalDelete(!openModalDelete)
    setSelectedProductId(id)
  }
  const toggleWarningDeleteModal = () => {
    setOpenWarningDeleteModal(!openWarningDeleteModal)
  }

  const dispatch = useAppDispatch()
  const stockPagination = useAppSelector((state: RootState) => state.stock.data)
  const categories = useAppSelector((state: RootState) => state.categories.data)
  const stockDataState = useAppSelector((state: RootState) => {
    // return state.stock.data.content
    // console.log("/////////////////////////////////////////")
    // console.log(state)
    if (state?.stock?.data?.content) {
      const stockData = []
      state?.stock?.data?.content?.forEach((stock) => {
        const newObj = { ...stock }
        if (Object.isExtensible(newObj)) {
          if (!newObj.action) {
            newObj.action = () => (
              <>
                {createButton({
                  bgColor: '#BAD2D9',
                  color: 'white',
                  width: '34px',
                  height: '34px',
                  onClick: () => handleDetailsClick(stock),
                  icon: <Eye />,
                })}
                {createButton({
                  bgColor: '#FFC671',
                  color: 'white',
                  width: '34px',
                  height: '34px',
                  onClick: () =>
                    router.push(`/situationstock/carte/${stock?.id}`),
                  icon: <Pen />,
                })}
                {createButton({
                  bgColor: '#E78282',
                  color: 'white',
                  width: '34px',
                  height: '34px',
                  icon: <Delete />,
                  onClick: () => toggleDeleteModal(stock?.id),
                })}
              </>
            )
          }
        }
        stockData.push(newObj)
      })
      return stockData
    }
    return []
  })
  // console.log('test', handleDetailsClick(stockDataState[0]))
  const router = useRouter()
  const [selectedTab, setSelectedTab] = useState<string>('Toutes')
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [categorieFilter, setCategorieFilter] = useState('')
  const itemsPerPageOptions = [5, 10, 20];
  const [page, setPage] = useState(0); // Starting page should be 0
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[1]);

  useEffect(() => {
    dispatch(fetchStock({ query: searchFilter, category: categorieFilter, type: tabTypeMap[selectedTab], page: page, size: itemsPerPage }))
  }, [dispatch, searchFilter, categorieFilter, selectedTab, itemsPerPage, page])

  useEffect(() => {
    dispatch(fetchCategory())
  }, [])


  const handleDeleteItem = async () => {
    const response = await getAxiosDelete('refProducts/' + selectedProductId)
    setOpenModalDelete(false)
    if (response.status === 409) {
      setOpenWarningDeleteModal(true)
    }
    dispatch(fetchStock({ query: searchFilter, category: categorieFilter, type: tabTypeMap[selectedTab], page: page, size: itemsPerPage }))
  }


  const handleChange = (event: SelectChangeEvent) => {
    setCategorieFilter(event.target.value as string)
  }
  // Map tab labels to their corresponding types
  const tabTypeMap: { [key: string]: string } = {
    'Toutes': '',
    'Digital': 'DIGITAL',
    'Papier': 'PAPER',
  };
  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  }

  interface ButtonConfig {
    bgColor: string
    color: string
    width: string
    height: string
    onClick?: () => void
    icon: React.ReactNode
  }
  const createButton = (config: ButtonConfig) => (
    <CustomButton
      bgColor={config.bgColor}
      color={config.color}
      width={config.width}
      height={config.height}
      onClick={config.onClick}
      icon={config.icon}
      Padding='0px'
    />
  )

  const columns: Column[] = [
    { name: 'code', displayName: 'Code', align: 'left' },
    { name: 'title', displayName: 'TITRE', align: 'left' },
    { name: 'categoryProductLabel', displayName: 'catégorie', align: 'left' },
    { name: 'previewScale', displayName: 'Echelle', align: 'left', },
    { name: 'publishedOn', displayName: 'publication', align: 'left' },
    { name: 'type', displayName: 'type', align: 'left' },
    { name: 'quantity', displayName: 'Qte', align: 'left' },
    { name: 'action', displayName: 'action', align: 'left' },
  ]
  const tabLabels = ['Toutes', 'Papier', 'Digital']
  const customToolbar = () => (
    <Box sx={{ display: 'flex', marginBottom: '10px' }}>
      {tabLabels.map((label, index) => (

        <Box key={index} sx={{ display: 'flex', marginBottom: '5px' }}>
          <Box
            className={`${styles.tab} ${selectedTab === label ? styles.active : ''
              }`}
            onClick={() => handleTabChange(label)}
          >
            {label}
          </Box>
        </Box>
      ))}
    </Box>
  )

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }} >
        <Box sx={{ width: '95%', margin: '10px 0px 10px 0px', display: 'flex', justifyContent: { md: 'space-between', sm: 'center' }, gap: '10px', flexDirection: { sm: 'row', md: 'row', xs: 'column' }, alignItems: 'center', }} >
          <Box>
            <FormControl variant="outlined" className={styles.formControl}>
              <InputLabel htmlFor="recherche" className={styles.input}>
                Recherche
              </InputLabel>
              <OutlinedInput
                className={styles.searchbar}
                id="recherche"
                type={'text'}
                value={searchFilter}
                onChange={(e) => {
                  setSearchFilter(e.target.value)
                  setPage(0)
                }}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      edge="end"
                    >
                      <Search sx={{ color: 'black' }} />
                    </IconButton>
                  </InputAdornment>
                }
                label="Recherche"
              />
            </FormControl>
          </Box>
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '10px 0px 0px 0px'}} >
            <Box sx={{ minWidth: 120 }}>
              <FormControl fullWidth sx={{ '& .MuiSelect-outlined': { zIndex: 2, color: 'black', }, '& .MuiInputLabel-root': { zIndex: '2 !important', }, '& .MuiSelect-icon': { zIndex: 2, }, '& .MuiOutlinedInput-notchedOutline': { zIndex: 1, border: '0px', backgroundColor: 'white', }, }} >
                <SelectMui
                  value={categorieFilter}
                  name={StockArticleMap.categorie}
                  handleChange={handleChange}
                  label={'catégorie'}
                  items={categories}
                  isValue={false}
                  isDisabled={false}
                />
              </FormControl>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', padding: '5px 0px', }} >
        <Box sx={{ width: '95%', }} >
          <Card sx={{ padding: '15px', }} >
            <TableLayout>
              <CustomizedTable
                data={stockDataState as []}
                columns={columns}
                customToolbar={customToolbar}
                headerCellProps={{
                  sx: {
                    height: '50px',
                    borderRight: '5px solid #E7E7E7',
                    backgroundColor: 'rgba(231, 231, 231, 0.44)',
                  },
                }}
              />
            </TableLayout>
          </Card>
          <Card sx={{ marginTop: '10px', padding: '5px 10px', }} >
            <Box>
              {<PaginationTable
                data={stockPagination}
                page={page}
                itemsPerPage={itemsPerPage}
                setItemsPerPage={setItemsPerPage}
                setPage={setPage}
                itemsPerPageOptions={itemsPerPageOptions}
              />}
            </Box>
          </Card>
        </Box>
      </Box>
      <CustomPopup
        open={openModalDelete}
        title="Supprimer"
        type={'supression'}
        handleClose={toggleDeleteModal}
        onSubmit={handleDeleteItem}
        selectedId={selectedProductId}
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', }} >
          <Box sx={{ padding: '20px 120px', }} >
            <Typography align="center">
              Êtes-vous sûr de vouloir supprimer définitivement ce produit de la cartographie ? Cette action est irréversible.
            </Typography>
          </Box>
        </Box>
      </CustomPopup>
      <CustomPopup
        open={openWarningDeleteModal}
        title="Supprimer"
        type={'supression'}
        handleClose={toggleWarningDeleteModal}
        onSubmit={handleDeleteItem}
        selectedId={selectedProductId}
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', }} >
          <Box sx={{ padding: '20px 120px', }} >
            <Typography align="center">
              Impossible de supprimer cet élément.
            </Typography>
          </Box>
        </Box>
      </CustomPopup>
    </>
  )
}

export default SituationStockList
