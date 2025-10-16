import React, { useState } from 'react'
// import { useKeycloak } from '@react-keycloak/nextjs';
import DefaultTemplate from '../../components/templates'
import MainLayout from '../../components/layouts/mainLayout'
import SubHeader from '../../components/elements/SubHeader'
import Export from '../../assets/icons/Export'
import Plus from '../../assets/icons/Plus'
import SecondaryLayout from '../../components/layouts/secondaryLayout'
import SituationStockList from './SituationStockList'
import SituationStockDetails from './SituationStockDetail'
import { useRouter } from 'next/router'
import { StockArticles } from 'src/redux/slices/stockSlice'
import { subHeaderBody } from 'src/types'
import WithAuthRole from '../auth/WithAuthRole'


const SituationStock: React.FC = () => {
  const [openDragger, setOpenDragger] = useState(false)
  const [selectedRow, setData] = useState(null)
  const router = useRouter()
  //const disabled = false

  //   const { keycloak, initialized } = useKeycloak();

  //   if (!initialized || !keycloak.authenticated) {
  //     // Redirect to login page or handle authentication logic
  //     return null; // or redirect using Next.js router
  //   }

  const handleDetailsClick = (row: StockArticles) => {
    setOpenDragger(true)
    setData(row)
  }

  const onClose = () => {
    setOpenDragger(false)
  }

  // interface ButtonProps {
  //   type: 'button';
  //   title: string;
  //   disabled: boolean;
  //   icon: JSX.Element;
  //   style: React.CSSProperties;
  //   variant: 'contained' | 'outlined';
  //   onClick: () => void;
  // }
  
  // interface SubHeaderBody {
  //   title: string;
  //   elements: ButtonProps[];
  // }
  

  const body: subHeaderBody = {
    title: 'Situation stock',
    elements: [
      {
        type: 'button',
        title: 'Ajouter un nouveau',
        //disabled: true,
        icon: <Plus />,
        style: {
          color: 'white',
          backgroundColor: '#3DB36C',
          borderColor: '#6CD295',
          padding:'10px'
        },
        variant: 'contained',
        onClick: () => {
          router.push(`/situationstock/carte/ajout`)
        },
      },
      {
        type: 'button',
        title: 'Exporter',
        disabled: true,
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
        <SituationStockList handleDetailsClick={handleDetailsClick} />
      </SecondaryLayout>
      <SituationStockDetails
        openDragger={openDragger}
        onClose={onClose}
        selectedRow={selectedRow}
      />
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN', 'ADMIN'])(SituationStock)
