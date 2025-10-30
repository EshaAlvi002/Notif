// app/page.tsx (OPTIMIZED VERSION)

import { Metadata } from 'next';
import Hero from './components/HomePage';

export const metadata: Metadata = {
  title: 'Beautiful Wedding Stationery Templates | Digital Invitations',
  description: 'Create stunning wedding invitations, save-the-dates, and stationery with our customizable digital templates. Instant download, easy to edit, and print-ready. Perfect for your special day.',
  keywords: ['wedding invitations', 'save the date', 'wedding stationery', 'digital templates', 'customizable invitations', 'printable wedding cards', 'wedding templates', 'elegant invitations'],
  openGraph: {
    title: 'Notif - Beautiful Wedding Stationery Templates',
    description: 'Create stunning wedding invitations and stationery with our customizable digital templates. Instant download and print-ready.',
    type: 'website',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Notif Wedding Stationery Templates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Notif - Beautiful Wedding Stationery Templates',
    description: 'Create stunning wedding invitations and stationery with our customizable digital templates.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
  return <Hero />;
}