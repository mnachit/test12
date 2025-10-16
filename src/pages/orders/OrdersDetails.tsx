import React, { useEffect } from 'react'
import TemporaryDrawer from '../../components/elements/Drawer'
import styles from './orders.module.scss'
import CustomDivider from '../../components/elements/Divider'
import CustomButton from '../../components/elements/CustomButton'
import Traite from '../../assets/icons/Traite'
import Article from './Article'
import ArticleDetails from './ArticleDetails'
import Information from './Information'
import { useRouter } from 'next/router'
import { fetchCommandeDetail } from 'src/redux/slices/commandesSlice'
import { useAppDispatch, useAppSelector } from 'src/redux/store'
import { StatusComponent } from 'src/utils'

interface OrdersDetailsProps {
  openDragger: boolean
  onClose: () => void
  selectedRow : string
}

const OrdersDetails: React.FC<OrdersDetailsProps> = ({
  openDragger,
  onClose,
  selectedRow
}) => {
  const dispatch = useAppDispatch();
  const commandeDetail = useAppSelector((state)=>state.commandes.dataDetailCommande);
  const router = useRouter()

  useEffect(()=>{
    if(selectedRow!=null){
    console.log('selectedRow',selectedRow)
    dispatch(fetchCommandeDetail(selectedRow))
    }
  },[selectedRow])
  
  return (
    <TemporaryDrawer
      open={openDragger}
      onClose={onClose}
      title={'Détails Commande'}
    >
      <div className={styles.topSection}>
        <div className={styles.ordersDetailContainer}>
          <div className={styles.contentContainer}>
            <div className={styles.contentTitle}>Référence commande</div>
            <div className={styles.content}>{commandeDetail?.orderId}</div>
          </div>
          <div className={styles.contentContainer}>
            <div className={styles.contentTitle}>Date de la commande</div>
            <div className={styles.content}>{commandeDetail?.orderDate}</div>
          </div>
        </div>
        <CustomDivider />
        <div className={styles.ordersDetailContainer}>
          {StatusComponent(commandeDetail?.status)}
          <CustomButton
            icon={<Traite />}
            iconPosition="right"
            color="white"
            bgColor="#37BBF3"
            width="150px"
            height="45px"
            text={'Traiter'}
            onClick={() => router.push(`/orders/${commandeDetail.id}`)}
          />
        </div>
      </div>
      <div className={styles.bottomSection}>
        <CustomDivider label={'Commande Articles'} />
        <div
          style={{
            marginBottom: '25px',
            width: '80%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {commandeDetail &&
            commandeDetail?.articles &&
            commandeDetail?.articles.map((article,index) => (
              <Article key={index}>
                <ArticleDetails data={article} />
              </Article>
            ))}
          <Article>
            <Information
              data={commandeDetail}
              displayType={'traitementCommande'}
            />
          </Article>
          <Article>
            <Information
              data={commandeDetail}
              displayType={'informationPaiement'}
            />
          </Article>
          <Article>
            <Information data={commandeDetail} displayType={'coordoneesClient'} />
          </Article>
        </div>
      </div>
    </TemporaryDrawer>
  )
}

export default OrdersDetails
