import * as React from 'react'
import { ListItem, ListItemText } from '@mui/material'
import CustomDivider from 'src/components/elements/Divider'
import { StatusLabel } from 'src/constants'
import { checkNullOrEmpty } from 'src/utils'

const ArticleDetail = ({ data, displayType }) => {
  const renderHeaderArticle = (title) => (
    <>
      <ListItem key={title} sx={{ backgroundColor: '#E6F3F7' }}>
        <ListItemText
          primary={title}
          primaryTypographyProps={{ sx: idArticleStyle }}
        />
      </ListItem>
      <CustomDivider />
    </>
  )


  const renderTraitementCommande = () => {
    return (
      <>
        {renderHeaderArticle('Traitement de commande')}
        <ListItem>
          <ListItemText
            primary={'Statut de la commande'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(StatusLabel[data?.papierArticlesStatus])}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Date Prelevelment'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.papierPrdShippingInfo?.collectionDate)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />

        <ListItem>
          <ListItemText
            primary={'ID Chronopost'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.papierPrdShippingInfo?.cronopostTrackingId)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={"l'adresse de livraison"}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.deliveryAddress)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Zone de livraison'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.deliveryZone)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Charge de livraison'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.deliveryCharge, data?.paymentCurrency)}
            primaryTypographyProps={{ sx: valueStyleAmount }}
          />
        </ListItem>
        <CustomDivider />
      </>
    )
  }

  const renderInformationPaiement = () => {
    return (
      <>
        {renderHeaderArticle('Information de paiement')}
        <ListItem>
          <ListItemText
            primary={'ID Paiement'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.paymentId)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Date Paiement'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.paymentDate)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Total Montant payé'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText

            primary={checkNullOrEmpty(data?.paymentAmount, data?.paymentCurrency)}
            primaryTypographyProps={{ sx: valueStyleAmount }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Prix De Réservation'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText

            primary={checkNullOrEmpty(data?.paymentAmount)}
            primaryTypographyProps={{ sx: valueStyleAmount }}
          />
        </ListItem>
        <CustomDivider />
      </>
    )
  }

  const renderCoordoneesClient = () => {
    const clientData = data?.customer
    return (
      <>
        {renderHeaderArticle('Coordonnées client')}
        <>
          <ListItem>
            <ListItemText
              primary={"Nom"}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(clientData?.lastName)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
          <ListItem>
            <ListItemText
              primary={"Prénom"}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(clientData?.firstName)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
          <ListItem>
            <ListItemText
              primary={checkNullOrEmpty(clientData?.identityType)}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(clientData?.identityNumber)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
          <ListItem>
            <ListItemText
              primary={"Adresse"}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(data?.deliveryAddress)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
          <ListItem>
            <ListItemText
              primary={"GSM"}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(clientData?.phoneNumber)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
          <ListItem>
            <ListItemText
              primary={"Adresse email"}
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={checkNullOrEmpty(clientData?.email)}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
        </>
        <CustomDivider />
      </>
    )
  }

  const renderCartInfoOuest = () => {
    return (
      <>
        {renderHeaderArticle('coin sud-ouest')}
        <ListItem>
          <ListItemText
            primary={'Lat.sud'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.sudOuestLatSud)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'LONG.ouest'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.sudOuestLongOuest)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
      </>
    )
  }
  const renderCartInfoNord = () => {
    return (
      <>
        {renderHeaderArticle('coin sud-ouest')}
        <ListItem>
          <ListItemText
            primary={'Lat.nord'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.nordEstLatSud)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
        <CustomDivider />
        <ListItem>
          <ListItemText
            primary={'Long.est'}
            primaryTypographyProps={{ sx: columnStyle }}
          />
          <ListItemText
            primary={checkNullOrEmpty(data?.nordEstLongOuest)}
            primaryTypographyProps={{ sx: valueStyle }}
          />
        </ListItem>
      </>
    )
  }
  return (
    <>
      {/* {renderArticleDetails()} */}
      {displayType === 'traitementCommande' && renderTraitementCommande()}
      {displayType === 'informationPaiement' && renderInformationPaiement()}
      {displayType === 'coordoneesClient' && renderCoordoneesClient()}
      {displayType === 'coin-sud-ouest' && renderCartInfoOuest()}
      {displayType === 'coin-nord-est' && renderCartInfoNord()}
    </>
  )
}

export default ArticleDetail

// const style = {
//   py: 0,
//   width: '90%',
//   borderRadius: 2,
//   border: '1px solid',
//   borderColor: 'divider',
//   backgroundColor: 'background.paper',
// }
const baseStyle = {
  fontFamily: `'Inter', sans-serif`,
  fontSize: '13px',
  lineHeight: '17px',
  letterSpacing: '0.05em',
}

const idArticleStyle = {
  ...baseStyle,
  textAlign: 'left',
  color: '#112850',
  textTransform: 'uppercase',
  fontWeight: 700,
}

const valueStyle = {
  ...baseStyle,
  color: '#2d3748',
  fontSize: '14px',
  lineHeight: '22px',
  letterSpacing: '0.1em',
  textAlign: 'end',
  fontWeight: 400,
}
const valueStyleAmount = {
  ...baseStyle,
  color: '#2d3748',
  fontSize: '14px',
  lineHeight: '22px',
  letterSpacing: '0.1em',
  textAlign: 'end',
  fontWeight: 700,
}

const columnStyle = {
  ...baseStyle,
  color: '#4a5568',
  fontWeight: 700,
  textAlign: 'left',
  textTransform: 'uppercase',
}
