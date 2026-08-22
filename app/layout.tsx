import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://alerts.socratium.xyz'),
  title: 'Coding Agent Alerts | SMS Compliance',
  description: 'Consent flow, privacy policy, terms, and representative messages for owner-only production SMS alerts.',
  openGraph: {
    title: 'Coding Agent Alerts',
    description: 'SMS consent, privacy, terms, and representative operational messages.',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coding Agent Alerts',
    description: 'SMS consent, privacy, terms, and representative operational messages.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
