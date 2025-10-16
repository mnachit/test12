import React, { useEffect, useState } from 'react'
import CustomizedTable from '../../components/elements/Table'
import TableLayout from '../../components/layouts/tableLayout'
import { Box, Card, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, SelectChangeEvent, } from '@mui/material'
import { Search } from '@mui/icons-material'
import CustomButton from '../../components/elements/CustomButton'
import Eye from '../../assets/icons/Eye'
import Calendar from '../../assets/icons/Calendar'
import BasicModal from '../../components/elements/Popup'
import CustomCalendar from '../../components/elements/Calendar'
import styles from './orders.module.scss'
import { useRouter } from 'next/router'
import { fetchCommandes, } from 'src/redux/slices/commandesSlice'
import { RootState, useAppDispatch, useAppSelector } from 'src/redux/store'
import { Column, data } from 'src/types'
import { Status, StatusLabel } from 'src/constants/'
import SelectMui from 'src/components/elements/Select/Select'
import Traite from 'src/assets/icons/Traite'
import PaginationTable from 'src/components/elements/Table pagination'

interface OrdersListProps {
  handleDetailsClick: (id) => void
}
export interface DateRange {
  startDate: string
  endDate: string
  key: string
}
const OrdersList: React.FC<OrdersListProps> = ({ handleDetailsClick }) => {
  // const [loading, setLoading] = useState(true);
  
  const [formattedDates, setFormattedDates] = useState({ startDate: '', endDate: '' });
  const [dateRange, setDateRange] = useState<DateRange[]>([])
  const itemsPerPageOptions = [5, 10, 20];
  const router = useRouter()
  const dispatch = useAppDispatch()
  const data = useAppSelector((state: RootState) => {
    return state.commandes.dataCommande as data
  })
  const [openCalendar, setOpenCalendar] = useState<boolean>(false)
  
  const [page, setPage] = useState(0); // Starting page should be 0
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[1]);
  const [status, setStatus] = React.useState<string>('')
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [formattedStartDate,setFormattedStartDate] = useState('');
  const [formattedEndDate,setFormattedEndDate] = useState('');
  
  
  useEffect(() => {
    if (!dateRange || dateRange.length === 0) {
      setDateRange([
        {
          startDate: '',
          endDate: '',
          key: 'selection',
        },
      ])
    }
  }, [dateRange])


  useEffect(() => {
    dispatch(fetchCommandes({
      page: page, size: itemsPerPage,
      status: status,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
      word: searchFilter
    }))
      // .then(() => setLoading(false)) // Mark loading as false when data is fetched
      .catch((error) => console.error('Error fetching data:', error));
  }, [dispatch, status, searchFilter, formattedDates, itemsPerPage, page])


  const handleCloseModal = () => {
    setOpenCalendar(!openCalendar)
  }

  const handleChange = (event: SelectChangeEvent) => {
    setStatus(event.target.value as string)
  }

  const createButton = (
    buttonText: string,
    buttonColor: string,
    onClickHandler: () => void,
    icon?: React.ReactNode,
  ) => {
    return (
      <CustomButton
        bgColor={buttonColor}
        color="white"
        width="90px"
        height="34px"
        icon={icon} // You can customize the icon based on your needs
        iconPosition="right"
        onClick={() => onClickHandler()} // Call the onClickHandler with the id when button is clicked
        text={buttonText}
      />
    )
  }

  const handleProcessClick = (id: string) => {
    router.push({
      pathname: `/orders/${id}`,
    })
  }

  const columns: Column[] = [
    { name: 'orderId', displayName: 'Référence commande', align: 'center' },
    { name: 'orderDate', displayName: 'Date et heure de la commande', align: 'center', },
    { name: 'paymentId', displayName: 'Référence paiement', align: 'center' },
    { name: 'paymentDate', displayName: 'Date et heure de paiement', align: 'center', },
    { name: 'paymentAmount', displayName: 'Total Montant payé', align: 'center' },
    { name: 'status', displayName: 'Statut', align: 'center' },
    {
      name: 'action', displayName: 'Actions', align: 'center',
      actionRenderer: (rowData) => {
        return (
          <>
            {createButton('Détails', '#BAD2D9', () => handleDetailsClick(rowData?.id as string), <Eye />,)}
            {createButton('Traiter', '#37BBF3', () => handleProcessClick(rowData?.id as string), <Traite />,)}
          </>
        )
      },
    },
  ]

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }} >
        <Box sx={{ width: '95%', margin: '20px 0px 10px 0px', display: 'flex', justifyContent: { md: 'space-between', sm: 'center' }, gap: '10px', flexDirection: { sm: 'row', md: 'row', xs: 'column' }, alignItems: 'center', }} >
            <Box>
              <FormControl variant="outlined" className={styles.formControl}>
                <InputLabel htmlFor=" " className={styles.input}>
                  Recherche
                </InputLabel>
                <OutlinedInput
                  className={styles.searchbar}
                  id="recherche"
                  type={'text'}
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton aria-label="toggle password visibility" edge="end" >
                        <Search sx={{ color: 'black' }} />
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Recherche"
                />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '10px', }} >
              <Box sx={{ minWidth: 120 }}>
                <FormControl
                  fullWidth
                  sx={{
                    marginTop: '0px',
                    '& .MuiSelect-outlined': {
                      zIndex: 2,
                      color: 'black',
                    },
                    '& .MuiInputLabel-root': {
                      zIndex: '2 !important',
                    },
                    '& .MuiSelect-icon': {
                      zIndex: 2,
                    },
                    '& .MuiOutlinedInput-notchedOutline': {
                      zIndex: 1,
                      border: '0px',
                      backgroundColor: 'white',
                    },
                  }}
                >
                  {/* <InputLabel id="status-filter">Status</InputLabel> */}
                  <SelectMui
                    // id="simple-select"
                    label={"statut"}
                    name="status"
                    value={status}
                    handleChange={handleChange}
                    isValue={true}
                    items={[
                      { label: StatusLabel.UNTREATED, value: Status.UNTREATED },
                      { label: StatusLabel.BEING_PROCESSED, value: Status.BEING_PROCESSED, },
                      { label: StatusLabel.READY, value: Status.READY },
                      { label: StatusLabel.SHIPPED, value: Status.SHIPPED },
                    ]}
                    isDisabled={false}
                  />
                </FormControl>
              </Box>
              <Box key={'calendar'} sx={{ height: '56px', width: '250px', backgroundColor: '#FFFFFF', padding: '0px 25px 0px 25px', display: 'flex', alignItems: 'center', cursor: 'pointer', }}
                onClick={handleCloseModal}
              >
                <Box sx={{ width: '100%' }}>
                  {formattedDates.endDate === formattedDates.startDate ? (
                    <> {formattedDates.startDate} </>
                  ) : formattedDates.endDate !== formattedDates.startDate ? (
                    <>
                      Du {formattedDates.startDate} Au {formattedDates.endDate}
                    </>
                  ) : !formattedDates.endDate ? (
                    'test'
                  ) : ''}
                </Box>
                <Calendar />
              </Box>
            </Box>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', padding: '5px 0px', }} >
        <Box sx={{ width: '95%', }} >
          <Card sx={{ padding: '10px', }} >
            <TableLayout>
              <CustomizedTable
                data={data || []}
                columns={columns}
                headerCellProps={{
                  sx: {
                    height: '50px',
                    borderRight: '5px solid #E7E7E7',
                    backgroundColor: 'rgba(231, 231, 231, 0.44)',
                    textAlign: 'center'
                  },
                }}
              />
            </TableLayout>
          </Card>

          <Card sx={{ marginTop: '10px', padding: '5px 10px', }} >
            <Box>
              {<PaginationTable
                data={data}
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
      <BasicModal open={openCalendar} handleClose={handleCloseModal}>
        <CustomCalendar setState={setDateRange} state={dateRange} setFormattedDates={setFormattedDates} setFormattedEndDate={setFormattedEndDate} setFormattedStartDate={setFormattedStartDate} />
      </BasicModal>
    </>
  )
}

export default OrdersList