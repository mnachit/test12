import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export interface User {
  content:
    {
    id: number
    firstName: string
    lastName: string
    fullName: string
    email: string
    phone: number
    autorisation: string[]
    action?: () => React.ReactElement
    }[]
    pagable :
    {
      sort : {
      empty:boolean
      sorted:boolean
      unsorted:boolean
      }
      offset:number
      pageSize:number
      pageNumber:number
      paged:boolean
      unpaged:boolean
    }
    last:boolean
    totalElements:number
    totalPages:number
    size:number
    number:number
    sort : {
      empty:boolean
      sorted:boolean
      unsorted:boolean
    }
    first:boolean
    numberOfElements:number
    empty:boolean

  
}

export interface UserState {
  data: User
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  data: {
    content:[
      {
      id: 0,
      firstName: null,
      lastName: null,
      fullName: null,
      email: null,
      phone: 0,
      autorisation: [null]
    }
  ],
  pagable :
    {
      sort : {
      empty:null,
      sorted:null,
      unsorted:null,
      },
      offset:0,
      pageSize:0,
      pageNumber:0,
      paged:null,
      unpaged:null,
    },
    last:null,
    totalElements:0,
    totalPages:0,
    size:0,
    number:0,
    sort : {
      empty:null,
      sorted:null,
      unsorted:null,
    },
    first:null,
    numberOfElements:0,
    empty:null,

},
  loading: false,
  error: null,
}

export const fetchUser = createAsyncThunk('user/fetch', async () => {
  
  const data: User = {
    content:[
      {
      id: 1,
      firstName: 'firstName',
      lastName: 'lastName',
      fullName: 'fullName test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits en papier']
    },
    {
      id: 2,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['modifier / supprimer']
    },
    {
      id: 3,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['roll back']
    },
    {
      id: 4,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits numeriques',]
    },
    {
      id: 4,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits numeriques',]
    },
    {
      id: 4,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits numeriques',]
    },
    {
      id: 4,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits numeriques',]
    },
    {
      id: 4,
      firstName: 'test',
      lastName: 'test',
      fullName: 'test test',
      email: 'test@test.com',
      phone: 1,
      autorisation: ['produits numeriques',]
    }
  ],
  pagable: {
    sort:{
      empty:true,
      sorted:false,
      unsorted:false
    },
    offset:0,
    pageSize:10,
    pageNumber:0,
    paged:true,
    unpaged:false
  },
  last: true,
  totalElements: 100,
  totalPages: 10,
  size: 10,
  number: 0,
  sort: {
      empty: true,
      sorted: false,
      unsorted: true
  },
  first: true,
  numberOfElements: 1,
  empty:false
}
  await new Promise((resolve) => setTimeout(resolve, 3000))
  //   throw new Error('Invalid')
  return data;
  console.log('data',data)
})

export const UserSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUser.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.data = action.payload
    })

    builder.addCase(fetchUser.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })
  },
})

export default UserSlice.reducer
