import React, { useEffect, useState } from 'react'
import DefaultTemplate from '../../components/templates'
import MainLayout from '../../components/layouts/mainLayout'
import OrdersList from './OrdersList'
import SubHeader from '../../components/elements/SubHeader'
import Export from '../../assets/icons/Export'
import SecondaryLayout from '../../components/layouts/secondaryLayout'
import OrdersDetails from './OrdersDetails'
// import { Commande } from 'src/redux/slices/commandesSlice'
import { subHeaderBody } from 'src/types'
import WithAuthRole from 'src/pages/auth/WithAuthRole'
const OrdersPage: React.FC = () => {
  const [openDragger, setOpenDragger] = useState(false)
  const [selectedRow, setSelectedRow] = useState<string | null>(null) // Assuming OrderType is the type for your row data

  const handleDetailsClick = (row: string) => {
    if(row){
    setOpenDragger(true)
    setSelectedRow(row)
  }
  }

  const onClose = () => {
    setOpenDragger(false)
  }

  useEffect(() => {
    if (selectedRow) console.log('selected Row =====>', selectedRow)
  }, [selectedRow])

  const body: subHeaderBody = {
    title: 'Commandes',
    elements: [
      {
        type: 'button',
        title: 'Exporter',
        icon: <Export />,
        style: {
          color: 'white',
          borderColor: 'white',
        },
        variant: 'outlined',
        onClick: () => {
          alert('exported')
        },
      },
    ],
  }

  return (
    <DefaultTemplate>
      <MainLayout>
        <SubHeader body={body} />
      </MainLayout>
      <SecondaryLayout>
        <OrdersList handleDetailsClick={handleDetailsClick} />
      </SecondaryLayout>
      <OrdersDetails
        openDragger={openDragger}
        onClose={onClose}
        selectedRow={selectedRow}
      />
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN'])(OrdersPage)
