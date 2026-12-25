import '../styles/globals.scss';
import Page from '../components/Page';
import { GoogleAnalytics } from '@next/third-parties/google';

function MyApp({ Component, pageProps }) {
  const { meta, ...otherProps } = pageProps;

  return (
    <Page meta={meta}>
      <Component {...otherProps} />
      {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
      )}
    </Page>
  );
}

export default MyApp;
