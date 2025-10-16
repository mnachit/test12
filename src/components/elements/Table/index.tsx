import React from 'react'
import styles from './customizedTable.module.scss'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from '@mui/material'
import { TableContainerOwnProps } from '@mui/material/TableContainer'
import { TableCellProps } from '@mui/material/TableCell'
import { Column, data } from 'src/types'

export interface RowData {
  [key: string]: string | number | boolean | React.ReactNode | CallableFunction
}

// interface UsersData {
//   id: string
//   fullName: string
//   email: string
//   phone: string
//   autorisation: React.ReactNode[]
//   action: () => React.ReactNode
// }
function isValidAlignValue(
  align: string | undefined,
): align is 'inherit' | 'center' | 'left' | 'right' | 'justify' {
  return (
    align === 'inherit' ||
    align === 'center' ||
    align === 'left' ||
    align === 'right' ||
    align === 'justify'
  )
}
interface CustomizedTableProps extends TableContainerOwnProps {
  data: data | []
  customToolbar?: () => React.ReactNode
  headerCellProps?: TableCellProps
  mainCellProps?: TableCellProps
  columns: Column[]
  hasPagination?: boolean
  page?: number
  setPage?: React.Dispatch<React.SetStateAction<number>>
  rowsPerPage?: number
  setRowsPerPage?: React.Dispatch<React.SetStateAction<number>>
  firstRowHeaderCenter?: boolean
}

const CustomizedTable: React.FC<CustomizedTableProps> = ({
  data,
  customToolbar,
  columns,
  headerCellProps,
  mainCellProps,
  firstRowHeaderCenter,
  ...props
}) => {

  let dataList: []

  if (Array.isArray(data)) {
    dataList = data
  } else if (data !== undefined) {
    dataList = data.content
  } else {
    dataList = []
  }

  const renderCell = (row: RowData, column: Column, index) => {
    if (column.name === 'action' && column.actionRenderer) {
      return (
        <div className={styles.groupButtons}>{column.actionRenderer(row)}</div>
      )
    } else if (column.name === 'action' && !column.actionRenderer) {
      return typeof row[column.name] === 'function' ? (
        <div className={styles.groupButtons}>
          {typeof row[column.name] === 'function' ? (row[column.name] as CallableFunction)() ?? "---" : row[column.name] ?? "---"}
        </div>
      ) : null;
    } else if (column.customRender) {
      return column.customRender(index)
    } else {
      return row[column.name] ?? "---"
    }
  }

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      {customToolbar && customToolbar()}
      <TableContainer component={Paper} {...props}>
        <Table
          sx={{ minWidth: 650 }}
          size="small"
          aria-label="customized table"
        >
          <TableHead
            sx={{
              height: '50px',
            }}
          >
            <TableRow>
              {columns.map((column: Column, index: number) => (
                <TableCell
                  key={'tableCell' + index}
                  className={styles.headerCell}
                  sx={ {
                    backgroundColor: 'rgba(231, 231, 231, 0.44)',
                  } }
                  {...headerCellProps}
                  
                  style={(index == 0 && firstRowHeaderCenter)? {textAlign: 'center'} : {}}
                >
                  {column.displayName}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {dataList.map((row: RowData, rowIndex: number) => (
              <TableRow key={'rowIndex' + rowIndex}>
                {columns.map((column: Column, colIndex: number) => (
                  <TableCell
                    key={'colIndex' + colIndex}
                    align={
                      isValidAlignValue(column.align) ? column.align : 'left'
                    }
                    {...mainCellProps}
                  >
                    {renderCell(row, column, rowIndex + 1) as React.ReactNode}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default CustomizedTable;