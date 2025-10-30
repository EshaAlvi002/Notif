// app/layout.tsx

import "./globals.css";
import type { Metadata } from "next";
import Providers from "./providers";
import { WebVitals } from './components/WebVitals';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com'),
  title: {
    default: 'Notif - Beautiful Wedding Stationery Templates',
    template: '%s | Notif'
  },
  description: 'Create stunning wedding invitations, save-the-dates, and stationery with our customizable digital templates. Instant download, easy to edit, and print-ready.',
  keywords: ['wedding invitations', 'save the date', 'wedding stationery', 'digital templates', 'customizable invitations', 'printable wedding cards'],
  authors: [{ name: 'Notif' }],
  creator: 'Notif',
  publisher: 'Notif',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: 'Notif - Beautiful Wedding Stationery Templates',
    description: 'Create stunning wedding invitations, save-the-dates, and stationery with our customizable digital templates.',
    siteName: 'Notif',
    images: [
      {
        url: '/og-image.jpg', // Create this image
        width: 1200,
        height: 630,
        alt: 'Notif Wedding Stationery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Notif - Beautiful Wedding Stationery Templates',
    description: 'Create stunning wedding invitations and stationery with our customizable templates.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add from Google Search Console
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WebVitals />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}