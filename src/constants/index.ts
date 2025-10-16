export const RoutesLabel = {
  TABLEAUDEBOARD: '/TableauDeBoard',
  ORDERS: '/orders',
  SITUATIONSTOCK: '/SituationStock',
  USERS: '/users',
}

export const Status = {
  UNTREATED: 'UNTREATED',
  BEING_PROCESSED: 'BEING_PROCESSED',
  READY: 'READY',
  SHIPPED: 'SHIPPED',
}

export const StatusLabel = {
  UNTREATED: 'Non traité',
  BEING_PROCESSED: 'En cours de Traitement',
  READY: 'Prêt',
  SHIPPED: 'Expédié',
}


export const CommandesType = {
  DIGITAL: 'Numérique',
  PAPER: 'Papier',
  DIGITAL_V: 'Numérique (vectorielle)',
}

export const ProductCategory = {
  ENC : 'Cartes Electroniques',
  NRMC: 'CARTES MARINES',
  NVMC: 'CARTES MARINES',
  PMC : 'CARTES MARINES',
  NNB : 'OUVRAGES NAUTIQUES', 
  PNB : 'OUVRAGES NAUTIQUES', 
}


export const StockArticleMap = {
  id: "id",
  code: "code",
  codeIso: "codeIso",
  titre: "title",
  type: "type",
  publication: "publishedOn",
  edition: "edition",
  echelle: "previewScale",
  urlPreview: "urlPreview",
  unitPrice: "unitPrice",
  currency: "currency",
  averageLatitude: "averageLatitude",
  sudOuestLatSud: "sudOuestLatSud",
  sudOuestLongOuest: "sudOuestLongOuest",
  nordEstLatSud: "nordEstLatSud",
  nordEstLongOuest: "nordEstLongOuest",
  categorie: "categoryProduct",
  qte: "quantity",
  label: "label"
}

export const ProductType = [
  { label: 'PAPER', value: '1' },
  { label: 'DIGITAL', value: '2' },
  { label: 'DIGITAL_V', value: '3' }
]
//not used
export const Echelle = [
  { label: '1/10000', value: '1/10000' },
  { label: '1/5000', value: '1/5000' },
  { label: '90 000', value: '90 000' },
  { label: '8 000', value: '8 000' },
  { label: '700g', value: '700g' },
  { label: '450g', value: '450g' },
  { label: '45 000', value: '45 000' },
  { label: '400g', value: '400g' },
  { label: '4 000', value: '4 000' },
  { label: '12000', value: '12000' },
  { label: '1/50000', value: '1/50000' },
  { label: '1/50 000', value: '1/50 000' },
  { label: '1/5 000', value: '1/5 000' },
  { label: '1/20 000', value: '1/20 000' },
  { label: '1/150 010', value: '1/150 010' },
  { label: '1/147 980', value: '1/147 980' },
  { label: '1/145 847', value: '1/145 847' },
  { label: '1/144 350', value: '1/144 350' },
  { label: '1/143 300', value: '1/143 300' },
  { label: '1/142 000', value: '1/142 000' },
  { label: '1/12 500', value: '1/12 500' },
  { label: '1/10 000', value: '1/10 000' },
  { label: '1/ 10 000', value: '1/ 10 000' },
]


export const getStatusColor = (status) => {
  switch (status) {
    case Status.UNTREATED:
      return '#FEF0F0'
    case Status.SHIPPED:
      return '#EEFFF6'
    case Status.READY:
      return '#EEFAFF'
    case Status.BEING_PROCESSED:
      return '#FCF9EF'
    default:
      return '#E6F3F7'
  }
}