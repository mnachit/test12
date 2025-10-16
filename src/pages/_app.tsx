import Head from 'next/head'
import '../styles/styles.scss'
import { Provider } from 'react-redux'
import { store } from 'src/redux/store'

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Poppins:wght@400;700&display=swap"
        />
      </Head>
      <Component {...pageProps} />
    </Provider>
  )
}
export default MyApp
