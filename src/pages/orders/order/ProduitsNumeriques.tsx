import React from 'react'
import { Box, Card, CardContent, Typography } from '@mui/material'
import CustomButton from 'src/components/elements/CustomButton'
import CustomizedTable from 'src/components/elements/Table'
import TableLayout from 'src/components/layouts/tableLayout'
import { StatusComponent } from 'src/utils'
import { Column, Elements } from 'src/types'
import BorderColorIcon from '@mui/icons-material/BorderColor'
import { useAppDispatch } from 'src/redux/store'
import { fetchCommandeDetail } from 'src/redux/slices/commandesSlice'
import { getAxiosPut } from 'src/redux/apis'

const ProduitsNumeriques = ({ idOrder, productN, status, digitalArticlesStatus }) => {
  const dispatch = useAppDispatch()
  interface CardHeader {
    elements: Elements[]
  }
  const columns2: Column[] = [
    { name: 'idArticle', displayName: 'CODE Article', align: 'center' },
    { name: 'downloadURL', displayName: 'URL TELECHARGEMENT', align: 'center' },
    { name: 'expirationDate', displayName: "Date d'Expiration", align: 'center' },
    { name: 'status', displayName: 'STATUT', align: 'center' },
    { name: 'action', displayName: 'Action', align: 'center' },
  ]
  const cardHeaderProduitsNumerique: CardHeader = {
    elements: [
      status !== 'SHIPPED'
        ? {
          type: 'button',
          title: 'Expédier',
          icon: <BorderColorIcon style={{ fontSize: 17 }} />,
          style: {
            color: 'rgba(14, 88, 119, 0.3);',
            borderColor: 'rgba(14, 88, 119, 0.3);',
          },
          variant: 'outlined',
          disabled: status !== 'READY',
          onClick: async () => {
            await getAxiosPut("orders/"+idOrder+"/articles/DIGITAL/shipping");
            dispatch(fetchCommandeDetail(idOrder));
          
          }
        }
        : undefined,
      {
        type: 'status',
        title: digitalArticlesStatus,
      },
    ].filter(Boolean) as Elements[],
  }
  return (productN != null && productN.length > 0 ?
    <Box sx={{ width: '100%', }} >
      <Card sx={{ width: '100%', paddingLeft: '20px', paddingRight: '20px', borderRadius: '10px', }} >
        <CardContent>
          <Box sx={{ paddingBottom: '10px', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }} >
            <Typography
              fontSize={20}
              color={'#34538A'}
              fontWeight={900}
              sx={{
                textTransform: 'uppercase',
              }}
            >
              Produits Numériques
            </Typography>
            <Box sx={{ columnGap: '5%', display: 'flex', width: '50%', justifyContent: 'end', }} >
              {cardHeaderProduitsNumerique?.elements &&
                cardHeaderProduitsNumerique.elements.map((element, index) =>
                  element.type === 'button' ? (
                    <CustomButton
                      key={'headerAction' + index}
                      variant={element?.variant}
                      height={'40px'}
                      icon={element?.icon}
                      iconPosition="left"
                      text={element?.title}
                      disabled={element?.disabled}
                      onClick={element?.onClick}
                    />
                  ) : element.type === 'status' ? (
                    StatusComponent(element.title)
                  ) : null,
                )}
            </Box>
          </Box>

          <TableLayout>
            <CustomizedTable
              data={productN}
              columns={columns2}
              headerCellProps={{}}
            />
          </TableLayout>
        </CardContent>
      </Card>
    </Box> : <></>
  )
}

export default ProduitsNumeriques
