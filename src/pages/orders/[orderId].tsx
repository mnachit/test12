import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { fetchCommandeDetail } from 'src/redux/slices/commandesSlice'
import { RootState, useAppDispatch, useAppSelector } from 'src/redux/store'
import { subHeaderBody } from 'src/types'
import Export from '../../assets/icons/Export'
import SubHeader from '../../components/elements/SubHeader'
import MainLayout from '../../components/layouts/mainLayout'
import SecondaryLayout from '../../components/layouts/secondaryLayout'
import DefaultTemplate from '../../components/templates'
import WithAuthRole from '../auth/WithAuthRole'
import OrderDetails from './order/OrderDetails'



const Order = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { orderId } = router.query
  const data = useAppSelector((state: RootState) => {
    const selectedOrder = state.commandes.dataDetailCommande;
    if (selectedOrder) {
      const tmpOrder = { ...selectedOrder }
      const articleTmp = []
      tmpOrder.articles.forEach((article) => {
        const tmpArticle = { ...article }
        tmpArticle.status = article.status
        articleTmp.push(tmpArticle)
      })
      tmpOrder.articles = articleTmp
      return tmpOrder
    }
  })

  useEffect(() => {
    dispatch(fetchCommandeDetail(orderId as string));
  }, [orderId])

  const body: subHeaderBody = {
    title: `Commande  #${data?.orderId}`,
    back: {
      title: 'TOUTES LES COMMANDES',
    },
    information: data?.orderDate,
    elements: [
      {
        type: 'status',
        title: data?.status as string, //Status.BEING_PROCESSED as string,
        style: {
          color: '#C59A00',
          backgroundColor: '#FFF4CF',
        },
        variant: 'contained',
      },
      {
        type: 'button',
        title: 'Exporter',
        icon: <Export />,
        style: {
          color: 'white',
          borderColor: 'white',
          height: '42px'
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
        <OrderDetails data={data} />
      </SecondaryLayout>
    </DefaultTemplate>
  )
}

export default WithAuthRole(['SUPER_ADMIN', 'ADMIN'])(Order)