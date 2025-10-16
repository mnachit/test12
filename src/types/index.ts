// You can include shared interfaces/types in a separate file
// and then use them in any component by importing them. For
// example, to import the interface below do:
//
// import { User } from 'path/to/interfaces';

import { RowData } from 'src/components/elements/Table'

export type routeTitle = {
  label: string
  route: string
}[]

export interface Elements {
  type?: 'button' | 'status' | 'selector'
  options?: Array<{ label: string; value: string }>
  title?: string
  icon?: JSX.Element
  style?: React.CSSProperties
  variant?: 'text' | 'outlined' | 'contained'
  onClick?: () => void
  disabled?: boolean
}

export interface subHeaderBody {
  title: string
  back?: {
    title: string
  }
  information?: string
  elements?: Elements[]
  cards?: {
    title: string
    number: number
    icon: JSX.Element
    style: React.CSSProperties & { boxWidth?: string; boxBgColor?: string }
    onClick?: () => void
  }[]
}

export interface Column {
  name: string
  displayName: string
  align?: 'left' | 'center' | 'right' | string
  customRender?: (rowVal: string) => React.ReactNode
  actionRenderer?: (rowData: RowData) => React.ReactNode
}

export interface data {
  content: [],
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
