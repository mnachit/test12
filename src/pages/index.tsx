import React, { useEffect } from 'react'
import { useRouter } from 'next/router'

const IndexPage = () => {
  const router = useRouter()
  useEffect(() => {
    router.push('/orders')
  }, [])
  return <></>
}

export default IndexPage
// export const getServerSideProps = async () => {
//   return { props: {} }
// }
