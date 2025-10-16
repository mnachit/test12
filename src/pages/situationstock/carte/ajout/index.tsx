import React from 'react'
import DefaultTemplate from '../../../../components/templates'
import MainLayout from '../../../../components/layouts/mainLayout'
import SubHeader from '../../../../components/elements/SubHeader'
import Export from '../../../../assets/icons/Export'
import SecondaryLayout from '../../../../components/layouts/secondaryLayout'
import SituationStockEdit from '../SituationStockInEdit'
import { subHeaderBody } from 'src/types'

const index = () => {
  const body: subHeaderBody = {
    title: `Ajouter un nouveau`,
    back: { title: 'Situation stock' },
    elements: [
      {
        //disabled: true,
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
          //   color: '#C59A00',
          backgroundColor: 'red',
        },
        variant: 'text',
      },
    ],
  }

  return (
    <DefaultTemplate>
      <MainLayout>
        <SubHeader body={body} />
      </MainLayout>
      <SecondaryLayout>
        <SituationStockEdit />
      </SecondaryLayout>
    </DefaultTemplate>
  )
}

export default index
