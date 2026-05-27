import { Domine, Work_Sans, Space_Grotesk, Schibsted_Grotesk } from 'next/font/google';
import { Analytics } from "@vercel/analytics/next"
import './globals.css';

const tinos = Domine({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal'],
  variable: '--font-disp',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-anim',
  display: 'swap',
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Aksyom',
  description: 'Capture how work gets done. Map it. Decide on it. Automate it.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${tinos.variable} ${spaceGrotesk.variable} ${schibstedGrotesk.variable} ${workSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
