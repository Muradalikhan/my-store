import Navbar from '@/components/Navbar';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata = {
  title: {
    default: 'MyStore - Premium E-commerce Store | Quality Products & Secure Shopping',
    template: '%s | MyStore'
  },
  description: 'Discover amazing products at MyStore. Premium quality, secure payments with Stripe, and exceptional customer service. Shop with confidence for electronics, accessories, and more.',
  keywords: ['ecommerce', 'online shopping', 'electronics', 'accessories', 'secure payments', 'stripe', 'quality products'],
  authors: [{ name: 'MyStore Team' }],
  creator: 'MyStore',
  publisher: 'MyStore',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'MyStore - Premium E-commerce Store',
    description: 'Discover amazing products at MyStore. Premium quality, secure payments with Stripe, and exceptional customer service.',
    siteName: 'MyStore',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MyStore - Premium E-commerce Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyStore - Premium E-commerce Store',
    description: 'Discover amazing products at MyStore. Premium quality, secure payments with Stripe, and exceptional customer service.',
    images: ['/images/og-image.jpg'],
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
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
