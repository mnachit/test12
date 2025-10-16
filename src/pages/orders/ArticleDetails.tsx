import { IconButton, ListItem, ListItemText } from '@mui/material'
import React from 'react'
import Copy from 'src/assets/icons/Copy'
import CustomDivider from 'src/components/elements/Divider'
import { CommandesType, ProductCategory, getStatusColor } from 'src/constants'
import { StatusComponent, copyable } from 'src/utils'


const ArticleDetails = ({ data }) => {
  const { refIdElement, quantity, status, refProductType, refProductCategoryCode, digitalPrdShippingInfo } = data || {}
  const url: string = digitalPrdShippingInfo != null ? digitalPrdShippingInfo?.downloadURL + "/" + digitalPrdShippingInfo?.downloadKey : null;
  const key: string = digitalPrdShippingInfo?.downloadKey;


  const copy = (val: string) => {
    const textArea = document.createElement('textarea');
    textArea.style.position = "fixed";
    textArea.value = val;
    textArea.style.opacity = '0';
    const drawer = document.getElementById("TemporaryDrawer");
    drawer.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      const success = document.execCommand('copy');
      console.log(`Text copy was ${success ? 'successful' : 'unsuccessful'}.`);
    } catch (err) {
      console.error(err.name, err.message);
    }

    drawer.removeChild(textArea);

  }
  return (
    <>
      <ListItem sx={{ backgroundColor: getStatusColor(status) }}>
        <ListItemText
          primary={`code article - ${refIdElement}`}
          primaryTypographyProps={{ sx: idArticleStyle }}
        />
        <ListItemText primaryTypographyProps={{ sx: { float: 'right' } }}>
          {StatusComponent(status)}
        </ListItemText>
      </ListItem>
      <CustomDivider />
      <ListItem>
        <ListItemText
          primary="Catégorie"
          primaryTypographyProps={{ sx: columnStyle }}
        />
        <ListItemText
          primary={ProductCategory[refProductCategoryCode]}
          primaryTypographyProps={{
            sx: { ...valueStyle, textTransform: 'uppercase' },
          }}
        />
      </ListItem>
      <CustomDivider />
      <ListItem>
        <ListItemText
          primary="Type"
          primaryTypographyProps={{ sx: columnStyle }}
        />
        <ListItemText
          primary={CommandesType[refProductType]}
          primaryTypographyProps={{
            sx: { ...valueStyle, textTransform: 'uppercase' },
          }}
        />
      </ListItem>
      <CustomDivider />
      {refProductType === 'PAPER' && (
        <>
          <ListItem>
            <ListItemText
              primary="Qte"
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={quantity}
              primaryTypographyProps={{ sx: valueStyle }}
            />
          </ListItem>
          <CustomDivider />
        </>
      )}
      
      {refProductType?.startsWith('DIGITAL') && digitalPrdShippingInfo != null && (
        <>
          <ListItem style={{ maxHeight: '250px' }}>
            <ListItemText
              primary="URL"
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={copyable() ? url.substring(0, 33) + "..." : url}
              primaryTypographyProps={{ sx: valueStyle }}
            />
            <IconButton
              edge="end"
              color="inherit"
              style={{ width: '36px', height: '38px' }}
              aria-label="Notifications"
              onClick={() => { copy(url) }}
              // disabled={!copyable()}
              children={<Copy />}
            />

          </ListItem>
          <CustomDivider />
          <ListItem >
            <ListItemText
              primary="Clé"
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={key.substring(0, 28) + "..."}
              primaryTypographyProps={{ sx: valueStyle }}
            />
            <IconButton
              edge="end"
              color="inherit"
              style={{ width: '36px', height: '38px' }}
              aria-label="Notifications"
              onClick={()=>{copy(key)}}
              children={<Copy />}
            // disabled={!copyable()}
            />
        </ListItem>
        <CustomDivider />
        <ListItem>
            <ListItemText
              primary="Date d'expiration"
              primaryTypographyProps={{ sx: columnStyle }}
            />
            <ListItemText
              primary={digitalPrdShippingInfo?.expirationDate}
              primaryTypographyProps={{ sx: valueStyle }}
            />
        </ListItem>
        <CustomDivider />
        </>
      )}
    </>
  )
}

export default ArticleDetails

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
  maxWidth: '600px',
  overflow: 'hidden',
  margin: '0px 20px'
}

const columnStyle = {
  ...baseStyle,
  color: '#4a5568',
  fontWeight: 700,
  textAlign: 'left',
  textTransform: 'uppercase',
}
