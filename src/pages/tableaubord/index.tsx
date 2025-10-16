import React from 'react'
import DefaultTemplate from '../../components/templates'
import MainLayout from '../../components/layouts/mainLayout'
import SubHeader from '../../components/elements/SubHeader'
import SecondaryLayout from '../../components/layouts/secondaryLayout'
import Dashboard from './Dashboard'
import CommandesNonTraite from 'src/assets/icons/CommandesNonTraite'
import CommandesEnCoursDeTraitement from 'src/assets/icons/CommandesEnCoursDeTraitement'
import CommandesPret from 'src/assets/icons/commandesPret'
import TotalExpedie from 'src/assets/icons/TotalExpedie'
import { subHeaderBody } from 'src/types'
import { RootState, useAppSelector } from 'src/redux/store'
import WithAuthRole from '../auth/WithAuthRole'

const TableBord: React.FC = () => {
  const orderCount = useAppSelector((state: RootState) => state.orderCount)

  //   const { keycloak, initialized } = useKeycloak();
  //   if (!initialized || !keycloak.authenticated) {
  //     // Redirect to login page or handle authentication logic
  //     return null; // or redirect using Next.js router
  //   }

  const body: subHeaderBody = {
    title: 'Tableau de bord',
    elements: [
      {
        type: 'selector',
        options: [
          { label: 'ALL Time', value: 'allTime' },
          { label: 'This Year', value: 'thisYear' },
          { label: 'Last Year', value: 'lastYear' },
          { label: 'This Month', value: 'thisMonth' },
          { label: 'Last 6 months', value: 'last6Months' },
        ],
      },
    ],
    cards: [
      {
        title: 'Commandes Non Traité',
        number: orderCount.dataOrderChart.orderStatusCounts.UNTREATED,
        icon: <CommandesNonTraite />,
        style: {
          color: '#012153',
          backgroundColor: 'rgba(255, 235, 235,0.8)',
          boxBgColor: '#FFC6C6',
          boxWidth: '22%',
        },
      },
      {
        title: 'Commandes En cours de traitement',
        number: orderCount.dataOrderChart.orderStatusCounts.BEING_PROCESSED,
        icon: <CommandesEnCoursDeTraitement />,
        style: {
          color: '#012153',
          backgroundColor: '#FFFAF2',
          boxBgColor: '#FFEBB8',
          boxWidth: '22%',
        },
      },
      {
        title: 'Commandes Prêt',
        number: orderCount.dataOrderChart.orderStatusCounts.READY,
        icon: <CommandesPret />,
        style: {
          color: '#012153',
          backgroundColor: 'rgba(195, 241, 255,0.5)',
          boxBgColor: 'rgba(195, 241, 255,0.81)',
          boxWidth: '22%',
        },
      },
      {
        title: 'Total Expédié',
        number: orderCount.dataOrderChart.orderStatusCounts.SHIPPED,
        icon: <TotalExpedie />,
        style: {
          color: '#012153',
          backgroundColor: 'rgba(195, 241, 255,0.6)',
          boxBgColor: '#BFFDE5',
          boxWidth: '22%',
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
        <Dashboard />
      </SecondaryLayout>
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN', 'ADMIN'])(TableBord)
