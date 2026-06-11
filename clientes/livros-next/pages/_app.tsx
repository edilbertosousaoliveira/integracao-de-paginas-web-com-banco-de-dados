import type { AppProps } from 'next/app';
import Head from 'next/head';

import Navegacao from '../components/Navegacao';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
          crossOrigin="anonymous"
        />
      </Head>

      <Navegacao />

      <div>
        <Component {...pageProps} />
      </div>
    </>
  );
}