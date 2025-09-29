import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Abhishek Joseph - Digital Marketer | SEO, PPC & Web Development Expert',
  description: 'Professional digital marketing services by Abhishek Joseph. Specializing in SEO, Google Ads, Meta Ads, Website Development, and Logo Design. Get results-driven marketing solutions.',
  keywords: 'digital marketing, SEO expert, Google Ads, Meta Ads, PPC specialist, web development, logo design, landing pages, Abhishek Joseph',
  authors: [{ name: 'Abhishek Joseph' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Abhishek Joseph - Digital Marketer',
    description: 'Professional digital marketing services specializing in SEO, PPC & Web Development',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}