import '../styles/app.css';
import { Analytics } from "@vercel/analytics/next";
import { Open_Sans } from 'next/font/google';

const openSans = Open_Sans({ subsets: ['latin'] });

export default function App({ Component, pageProps }) {
  return (
    <div className={openSans.className}>
      <Component {...pageProps} />
      <Analytics />
    </div>
  )
}
