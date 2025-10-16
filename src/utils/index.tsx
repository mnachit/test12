import { ProductType, Status } from 'src/constants/'
import React from 'react'

export const StatusComponent = (status: string) => {
  let color = ''
  let backgroundColor = ''
  let frenchStatus = ''
  switch (status) {
    case Status.UNTREATED:
      color = '#B30000' // Red
      backgroundColor = '#FFD0D0'
      frenchStatus = 'Non Traité'
      break
    case Status.SHIPPED:
      color = '#009A48' // Green
      backgroundColor = '#BFFDE5'
      frenchStatus = 'Expedié'
      break
    case Status.READY:
      color = '#0092D0' // Blue
      backgroundColor = '#D7F3FF'
      frenchStatus = 'Prêt'
      break
    case Status.BEING_PROCESSED:
      color = '#d3b032' // Yellow
      backgroundColor = '#FFF4CF'
      frenchStatus = 'En cours de Traitement'
      break
    case 'commandes':
      color = '#011739' // Red
      backgroundColor = '#D9F5EC'
      frenchStatus = 'commandes'
      break
    case 'Situation stock':
      color = '#011739' // Green
      backgroundColor = '#D9F5EC'
      frenchStatus = 'Situation stock'
      break
    case 'produits en papier':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'produits en papier'
      break
    case 'produits numeriques':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'produits numeriques'
      break
    case 'roll back':
      color = '#011739' // Green
      backgroundColor = '#D9F5EC'
      frenchStatus = 'roll back'
      break
    case 'modifier / supprimer':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'modifier / supprimer'
      break
    case 'Produits en papier':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'Produits en papier'
      break
    case 'Produits Numériques':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'Produits Numériques'
      break
    case 'MODIFIER / SUPPRIMER':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'MODIFIER / SUPPRIMER'
      break
    case 'MODIFIER QUANTITÉ':
      color = '#011739' // Green
      backgroundColor = '#EEF5D6'
      frenchStatus = 'MODIFIER QUANTITÉ'
      break
    default:
      color = '#000000' // Black (default color)
      backgroundColor = '#FFD0D0'
      break
  }

  return (
    <span
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: backgroundColor,
        color: color,
        padding: '5px 15px 5px 15px',
        borderRadius: '4px',
        maxWidth: '200px',
        textAlign: 'center',
        fontFamily: '"Poppins", sans-serif',
        //fontWeight: '700',
        fontSize: 13,
        height: '32px'
      }}
    >
      {frenchStatus}
    </span>
  )
}

export const nextStatus = (status?) => {
  let actionLabel = ''
  let code = ''
  let isDisabled = false
  // Determine the action label based on the status
  switch (status) {
    case Status.UNTREATED:
      actionLabel = 'En Cours de Traitement'
      code = Status.BEING_PROCESSED
      break
    case Status.BEING_PROCESSED:
      actionLabel = 'Prêt'
      code = Status.READY
      break
    case Status.READY:
      actionLabel = 'Expédié'
      code = Status.SHIPPED
      isDisabled = true
      break
    case Status.SHIPPED:
      actionLabel = 'Expédié'
      code = Status.SHIPPED
      isDisabled = true
      break
    default:
      break
  }
  return {
    label: actionLabel,
    disabled: isDisabled,
    code: code
  }
}

export const determineOverallStatus = (products) => {
  let nonTraiteCount = 0
  let enCoursCount = 0
  let pretCount = 0
  let expedierCount = 0

  // Count the occurrences of each status
  products.forEach((product) => {
    const productStatus = product.status.props.children
    switch (productStatus) {
      case 'Non Traité':
        nonTraiteCount++
        break
      case 'En Cours De Traitement':
        enCoursCount++
        break
      case 'Prêt':
        pretCount++
        break
      case 'Expedié':
        expedierCount++
        break
      default:
        break
    }
  })

  // Determine the overall status based on counts
  if (nonTraiteCount === products.length) {
    return Status.UNTREATED
  } else if (
    enCoursCount > 0 ||
    (pretCount > 0 && pretCount < products.length) ||
    (expedierCount > 0 && expedierCount < products.length)
  ) {
    return Status.BEING_PROCESSED
  } else if (pretCount === products.length) {
    return Status.READY
  } else if (expedierCount === products.length) {
    return Status.SHIPPED
  }
}

export const getBold = (val: string) => {
  return (
    <span style={{ fontWeight: 600 }} >
      {val}
    </span>
  )
}

export const copyable = () => {
  if (navigator.clipboard) { // If normal copy method available, use it
    return true;
  } else { // Otherwise fallback to the above function
    return false;
  }
}

export const checkNullOrEmpty = (val: string | number, val2?: string) => {
  if (val == null || val == "") {
    return "----";
  } else {
    return val2 != null ? val + " " + val2 : val;
  }
}

export const getTypeByCategory = (id: number) => {
  let type = ''
  switch (id) {
    case 1:
    case 2:
    case 5:
      type = ProductType[1].label
      break
    case 3:
      type = ProductType[2].label
      break
    case 4:
    case 6:
      type = ProductType[0].label
      break
  }
  return type
}