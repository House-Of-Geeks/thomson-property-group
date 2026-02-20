import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.thomsonpropertygroup.com.au'),
  title: {
    template: '%s | Thomson Property Group',
    default:
      'Thomson Property Group | Real Estate Agents Burpengary, Moreton Bay',
  },
  description:
    'Thomson Property Group is the trusted family real estate agency serving the Moreton Bay region. Specialists in residential sales, off-market properties, property management and house & land packages across Burpengary, Narangba, Caboolture, Morayfield, Deception Bay and North Lakes.',
  openGraph: {
    siteName: 'Thomson Property Group',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  alternates: {
    canonical: 'https://www.thomsonpropertygroup.com.au',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
