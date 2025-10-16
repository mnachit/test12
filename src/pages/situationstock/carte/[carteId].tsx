import React from 'react'
import DefaultTemplate from '../../../components/templates'
import MainLayout from '../../../components/layouts/mainLayout'
import SubHeader from '../../../components/elements/SubHeader'
import Export from '../../../assets/icons/Export'
import SecondaryLayout from '../../../components/layouts/secondaryLayout'
import { useRouter } from 'next/router'
import SituationStockEdit from './SituationStockInEdit'
import { subHeaderBody } from 'src/types'
import { useAppSelector } from 'src/redux/store'
import WithAuthRole from 'src/pages/auth/WithAuthRole'

const index = () => {
  const router = useRouter()
  const { carteId } = router.query
  const carteInfo = useAppSelector((state) =>
    state.stock.data?.content.find((stock) => stock.id.toString() === carteId),
  )
  const body: subHeaderBody = {
    title: `Produit  #${carteInfo?.code}`,
    back: { title: 'SITUATION STOCK' },
    elements: [
      {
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
      {
        // title: 'En cours de traitement',
        style: {
          color: '#C59A00',
          backgroundColor: 'red',
        },
        icon: <Export />,
        variant: 'contained',
      },
    ],
  }

  return (
    <DefaultTemplate>
      <MainLayout>
        <SubHeader body={body} />
      </MainLayout>
      <SecondaryLayout>
        <SituationStockEdit data={carteInfo} />
      </SecondaryLayout>
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN', 'ADMIN'])(index)
