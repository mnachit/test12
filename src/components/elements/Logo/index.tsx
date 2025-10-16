import Image from 'next/image'
import React from 'react'
import LogoImage from '../../../assets/imgs/DHOC.png'
const Logo = ({ width = 150, height = 145 }) => {
  return <Image src={LogoImage} alt="logo" width={width} height={height} />
}

export default Logo
