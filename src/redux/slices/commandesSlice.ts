import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { RootState } from '../store'
import { Status } from 'src/constants'

import React from 'react'
import { getAxiosGet } from '../apis'
import { StatusComponent, getBold } from 'src/utils'
interface FetchCommandesParams {
  status: string;
  startDate: string;
  endDate: string;
  word: string;
  page: number;
  size: number;
}
export interface DetailsCommande {

  id: string,
  orderId: number,
  orderDate: string,
  paymentId: number,
  paymentDate: string,
  paymentAmount: number,
  paymentCurrency: string,
  status: string,
  statusDate: number,
  papierArticlesStatus: string,
  papierArticlesStatusDate: string,
  digitalArticlesStatus: string,
  digitalArticlesStatusDate: string,
  papierPrdShippingInfo: {
    id: string,
    collectionDate: string,
    cronopostTrackingId: string,
  },
  customer: {
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: number,
    identityType: string,
    identityNumber: string
  },
  articles?:
  {
    id: string,
    quantity: number,
    status: string,
    statusDate: string,
    order: string,
    product: number,
    refProductType: string,
    digitalPrdShippingInfo: {
      id: string,
      downloadURL: string,
      downloadKey: string,
      expirationDate: string
    },
    unitPrice: string,
    idArticle: string,
    refIdElement: string,
    action?: () => JSX.Element

  }[]
  ,
  deliveryAddress: string,
  deliveryZone: string,
  deliveryCharge: number,
  digitalFilesSendDateTime: string,
  action?: () => JSX.Element

}

export interface Commande {
  content: DetailsCommande[],
  pageable: {
    sort: {
      empty: boolean,
      sorted: boolean,
      unsorted: boolean
    },
    offset: number,
    pageNumber: number,
    pageSize: number,
    paged: boolean,
    unpaged: boolean
  },
  last: boolean,
  totalElements: number,
  totalPages: number,
  size: number,
  number: number,
  sort: {
    empty: boolean,
    sorted: boolean,
    unsorted: boolean
  },
  first: boolean,
  numberOfElements: number,
  empty: boolean
}

export interface CommandeState {
  dataCommande: Commande
  dataDetailCommande: DetailsCommande
  loading: boolean
  error: string | null
}
const initialState: CommandeState = {
  dataCommande: {
    content: [],
    pageable: {
      sort: {
        empty: false,
        sorted: false,
        unsorted: false
      },
      offset: 0,
      pageNumber: 0,
      pageSize: 0,
      paged: false,
      unpaged: false
    },
    last: false,
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
    sort: {
      empty: true,
      sorted: false,
      unsorted: false
    },
    first: false,
    numberOfElements: 0,
    empty: true
  },
  dataDetailCommande: {
    id: null,
    orderId: 0,
    orderDate: null,
    paymentId: null,
    paymentDate: null,
    paymentAmount: 0,
    paymentCurrency: null,
    status: null,
    statusDate: null,
    papierArticlesStatus: null,
    papierArticlesStatusDate: null,
    digitalArticlesStatus: null,
    digitalArticlesStatusDate: null,
    papierPrdShippingInfo: {
      id: null,
      collectionDate: null,
      cronopostTrackingId: null,
    },
    customer: {
      id: null,
      firstName: null,
      lastName: null,
      email: null,
      phoneNumber: 0,
      identityType: null,
      identityNumber: null
    },
    articles:
      [{
        id: null,
        quantity: 0,
        status: null,
        statusDate: null,
        order: null,
        product: 0,
        refProductType: null,
        digitalPrdShippingInfo: {
          id: null,
          downloadURL: null,
          downloadKey: null,
          expirationDate: null,
        },
        unitPrice: null,
        idArticle: null,
        refIdElement: null,
        action: () => React.createElement('div', null), // Use React.createElement to create JSX
      }],
    deliveryAddress: null,
    deliveryZone: null,
    deliveryCharge: 0,
    digitalFilesSendDateTime: null,
  },
  loading: false,
  error: null,
}

export const fetchCommandes = createAsyncThunk('commandesSerachStatus/fetch', async ({ word, status, startDate, endDate, page, size }: FetchCommandesParams) => {
  try {

    const response = await getAxiosGet(`orders/filter-orders?word=${word}&status=${status}&startDate=${startDate}&endDate=${endDate}&page=${page}&size=${size}`)
    const data = response.data
    return {
      ...data,
      content: data.content.map((e: DetailsCommande) => {
        return {
          ...e,
          status: StatusComponent(e.status),
          paymentAmount: getBold(e.paymentAmount + " " + e.paymentCurrency),
          //deliveryCharge: getBold(e.deliveryCharge + " " + e.paymentCurrency)
        }
      })
    };
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})

export const fetchCommandeDetail = createAsyncThunk('commandeDetail/fetch', async (id: string) => {
  try {
    const response = await getAxiosGet(`orders/order-details?orderId=${id}`)
    return response.data;
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})

export const updateNumeriqueStatus = createAsyncThunk(
  'commandes/update-numerique-status',
  async (
    payload: {
      idCommande: string
    },
    { getState },
  ) => {
    console.log('entered in numerque dispatch')
    await new Promise((resolve) => setTimeout(resolve, 3000))
    const { idCommande } = payload
    const state = getState() as RootState

    const temp = state?.commandes?.dataCommande?.content?.map((commande) => {
      if (commande.id === idCommande) {
        return {
          ...commande,
          articles: commande.articles.map((article) => {
            if (article.refProductType.startsWith('DIGITAL')) {
              return {
                ...article,
                status: Status.SHIPPED,
              }
            }
            return article
          }),
        }
      }
      return commande
    })

    // Return the updated data
    return temp
  },
)

export const updatePapierStatus = createAsyncThunk(
  'commandes/update-papier-status',
  async (
    payload: {
      idCommande: string,
      statutCommande,
    },
    { getState },
  ) => {
    await new Promise((resolve) => setTimeout(resolve, 3000))
    const { idCommande, statutCommande } = payload
    const state = getState() as RootState

    const temp = state?.commandes.dataCommande.content.map((commande) => {
      if (commande.id === idCommande && commande.status === statutCommande) {
        return {
          ...commande,
          articles: commande.articles.map((article) => {
            if (article.refProductType === 'PAPER') {
              return {
                ...article,
                status: Status.SHIPPED,
              }
            }
            return article
          }),
        }
      }
      return commande
    })

    // Return the updated data
    return temp
  },
)

export const updateArticleStatus = createAsyncThunk(
  'commandes/articles/updateStatus',
  async (
    payload: {
      idArticle: string
      newStatus: string
      idCommande: string
    },
    { getState },
  ) => {
    // Destructure getState to access the current state
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Extract payload data
    const { idArticle, newStatus, idCommande } = payload
    // Access the current state
    const state = getState() as RootState

    // Map over the data and update the article status
    const temp = state?.commandes.dataCommande.content.map((commande) => {
      if (commande.id === idCommande) {
        return {
          ...commande,
          articles: commande.articles.map((article) => {
            if (article.idArticle === idArticle) {
              return {
                ...article,
                status: newStatus,
              }
            }
            return article
          }),
        }
      }
      return commande
    })

    // Return the updated data
    return temp
  },
)

export const CommandesSlice = createSlice({
  name: 'commandes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    // fetching commandes

    builder.addCase(fetchCommandes.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchCommandes.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.dataCommande = action.payload
    })

    builder.addCase(fetchCommandes.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })

    // finish fetching commandes

    // fetch detail commandes

    builder.addCase(fetchCommandeDetail.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchCommandeDetail.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.dataDetailCommande = action.payload
    })

    builder.addCase(fetchCommandeDetail.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })

    // finish fetching detail commandes



    //update article status

    builder.addCase(updateArticleStatus.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(updateArticleStatus.fulfilled, (state, action) => {
      console.log('payload ====> action payload fulfilled', action.payload)
      state.loading = false
      state.error = null
      state.dataCommande.content = action.payload
    })

    builder.addCase(updateArticleStatus.rejected, (state, action) => {
      console.log('payload ====> action payload rejected', action.error)
    })

    builder.addCase(updatePapierStatus.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(updatePapierStatus.fulfilled, (state, action) => {
      console.log(
        'payload ====> action payload fulfilled papier',
        action.payload,
      )
      state.loading = false
      state.error = null
      state.dataCommande.content = action.payload
    })

    builder.addCase(updatePapierStatus.rejected, (state, action) => {
      console.log('payload ====> action payload rejected', action.error)
    })

    builder.addCase(updateNumeriqueStatus.pending, (state) => {
      state.loading = true
      state.error = null
    })

    builder.addCase(updateNumeriqueStatus.fulfilled, (state, action) => {
      console.log('payload ====> action payload fulfilled', action.payload)
      state.loading = false
      state.error = null
      state.dataCommande.content = action.payload
    })

    builder.addCase(updateNumeriqueStatus.rejected, (state, action) => {
      console.log('payload ====> action payload rejected', action.error)
    })
  },
})

export default CommandesSlice.reducer
